import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sanitize from "sanitize-html";

const API = "https://api.zochil.io/v3/storefront";
const DOMAIN = "kuvcas.com";
const SHOP_ID = 13276;

const clean = (v) => (typeof v === "string" ? v.trim() : "");
const toNum = (v) => {
  if (v === null || v === undefined || String(v).trim() === "") return null;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : null;
};

function parseArr(v) {
  if (Array.isArray(v)) return v;
  try {
    const parsed = JSON.parse(v || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function stripHtml(v) {
  return sanitize(
    clean(v).replace(/<\/(?:p|li|div|h[1-6])>|<br\s*\/?>/gi, "\n"),
    { allowedTags: [], allowedAttributes: {} }
  )
    .replaceAll("&amp;", "&")
    .replaceAll("&nbsp;", " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function safeCdn(v) {
  if (typeof v !== "string") return null;
  try {
    const u = new URL(v);
    return u.origin === "https://cdn.zochil.shop" ? u.href : null;
  } catch {
    return null;
  }
}

async function fetchWithRetry(url, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(25000) });
      if (!res.ok) throw new Error(`${res.status} for ${url}`);
      return res;
    } catch (err) {
      if (i === retries - 1) throw err;
      await new Promise((r) => setTimeout(r, 500 * (i + 1)));
    }
  }
}

async function fetchJson(url) {
  const res = await fetchWithRetry(url);
  return res.json();
}

async function batch(items, concurrency, fn) {
  const out = [];
  for (let i = 0; i < items.length; i += concurrency) {
    out.push(...(await Promise.all(items.slice(i, i + concurrency).map(fn))));
  }
  return out;
}

function mapCategory(cat) {
  return {
    id: Number(cat.id),
    name: clean(cat.name),
    parentId: cat.parent_id ? Number(cat.parent_id) : null,
    image: safeCdn(cat.image || cat.icon) || null,
    children: Array.isArray(cat.children) ? cat.children.map(mapCategory) : [],
  };
}

function classifyGarment(name, categoryIds) {
  const n = name.toLowerCase();
  const isWomens = /эмэгтэй|women|lady|crop|skirt|dress|юбка/i.test(n);

  let type = "t-shirts";
  if (/beanie|малгай(?!тай)|cap\b|hat\b|balaclava/i.test(n)) {
    type = "beanies";
  } else if (/necklace|зүүлт|ring|бөгж|bag|цүнх|belt|бүс|sock|оймс|chain|bracelet|keychain|wallet|scarf|ороолт|gloves|бээлий/i.test(n)) {
    type = "accessories";
  } else if (/short(?!\s*sleeve)|шорт/i.test(n)) {
    type = "shorts";
  } else if (/pant|cargo|sweatpant|trouser|jean|өмд|jogger|denim/i.test(n)) {
    type = "pants";
  } else if (/jacket|puffer|bomber|coat|vest|windbreaker|куртик|пальто|хүрэм|parka/i.test(n)) {
    type = "jackets";
  } else if (/hoodie|малгайтай|zip-up|zip up/i.test(n) || categoryIds.includes(93630)) {
    type = "hoodies";
  } else if (/sweatshirt|sweater|knit|crewneck|pullover|cardigan|сүлжмэл|цамц/i.test(n)) {
    type = "sweatshirts";
  } else if (/tee|t-shirt|shirt|футболк|подволк|polo/i.test(n) || categoryIds.includes(93606)) {
    type = "t-shirts";
  } else if (categoryIds.includes(129183)) {
    type = "accessories";
  }

  return { garmentType: type, isWomens };
}

function detectCampaignSlug(name) {
  const u = name.toUpperCase();
  if (u.includes("VENOM")) return "venom";
  if (u.includes("THORN")) return "thorn";
  if (u.includes("VOID")) return "void";
  if (u.includes("BUTTERFLY")) return "butterfly";
  if (u.includes("BUILT TO SURVIVE")) return "built-to-survive";
  if (u.includes("REFLECTIVE")) return "reflective";
  if (u.includes("AURA")) return "aura";
  if (u.includes("CRYSTAL")) return "crystal";
  return null;
}

function normalizePrice(record) {
  return {
    price: record.hide_price === true ? null : toNum(record.price),
    salePrice: toNum(record.sale_price),
    saleStartsAt: clean(record.sale_start_at) || null,
    saleEndsAt: clean(record.sale_expire_at) || null,
  };
}

function normalizeProduct(record) {
  const rawImages = [
    ...parseArr(record.images).map((img) => safeCdn(img?.url ?? img)),
    safeCdn(record.image),
  ].filter(Boolean);
  const images = [...new Set(rawImages)];

  const categoryId = Number(record.category_id) || 93605;
  const categoryIds = [
    ...new Set(
      [categoryId, ...parseArr(record.category_ids)]
        .map(Number)
        .filter((n) => Number.isInteger(n) && n > 0)
    ),
  ];

  const name = stripHtml(record.name);
  const description = stripHtml(record.description || record.short_description);
  const specs = stripHtml(
    typeof record.specs === "string" && !/^[\[{]/.test(record.specs) ? record.specs : ""
  );

  const variants = parseArr(record.variants)
    .filter(
      (v) =>
        v.status === "enabled" &&
        Number(v.shop_id) === SHOP_ID &&
        Number(v.product_id) === Number(record.id)
    )
    .map((v) => ({
      id: String(v.id),
      options: parseArr(v.options).flatMap((opt) => {
        const label = stripHtml(opt.title);
        const value = stripHtml(String(opt.value ?? ""));
        return label && value ? [{ label, value }] : [];
      }),
      image: safeCdn(v.image),
      sku: clean(v.sku) || null,
      stock: toNum(v.stock ?? v.total_stock),
      ...normalizePrice(v),
    }));

  const sizes = [];
  const colors = [];
  for (const v of variants) {
    for (const opt of v.options) {
      const l = opt.label.toLowerCase();
      if (l.includes("хэмжээ") || l.includes("size")) {
        if (!sizes.includes(opt.value)) sizes.push(opt.value);
      } else if (l.includes("өнгө") || l.includes("color")) {
        if (!colors.includes(opt.value)) colors.push(opt.value);
      }
    }
  }

  const { garmentType, isWomens } = classifyGarment(name, categoryIds);
  const campaignSlug = detectCampaignSlug(name);

  // Determine real availability from base stock + variant stock
  const baseStock = toNum(record.total_stock ?? record.stock);
  const inStock =
    (baseStock !== null && baseStock > 0) ||
    variants.some((v) => v.stock !== null && v.stock > 0);

  return {
    id: Number(record.id),
    name,
    description,
    specs,
    sku: clean(record.sku) || null,
    categoryId,
    categoryIds,
    garmentType,
    isWomens,
    campaignSlug,
    sizes,
    colors,
    featured: Boolean(record.featured),
    createdAt: clean(record.created_at),
    stock: baseStock,
    inStock,
    ...normalizePrice(record),
    images,
    thumbnail: images[0] || null,
    hoverImage: images[1] || null,
    variants,
    sourceUrl: `https://${DOMAIN}/products/${categoryId}/${record.id}`,
  };
}

async function downloadLocalAsset(url, destPath) {
  try {
    const res = await fetchWithRetry(url, 2);
    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile(destPath, buf);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  console.log("Fetching kuvcas.com storefront data...");
  await mkdir("src/data", { recursive: true });
  await mkdir("public/images", { recursive: true });

  const [shopRes, branchesRes] = await Promise.all([
    fetchJson(`${API}/shops/by-domain/${DOMAIN}`),
    fetchJson(`${API}/branches/by-shop/${SHOP_ID}`).catch(() => ({ data: [] })),
  ]);

  const shop = shopRes.data.shop;
  const categories = (shopRes.data.categories || []).map(mapCategory);

  let localLogo = "/images/kuvcas-logo.jpg";
  if (safeCdn(shop.logo)) {
    const ok = await downloadLocalAsset(shop.logo, path.join("public", "images", "kuvcas-logo.jpg"));
    if (!ok) localLogo = safeCdn(shop.logo);
  }

  const first = await fetchJson(`${API}/products/by-shop/${SHOP_ID}?page=1&limit=50`);
  const total = Number(first.total || first.data?.length || 0);
  const totalPages = Math.max(1, Math.ceil(total / 50));
  console.log(`Found ${total} products across ${totalPages} pages.`);

  const restPages = await batch(
    Array.from({ length: totalPages - 1 }, (_, i) => i + 2),
    4,
    (p) => fetchJson(`${API}/products/by-shop/${SHOP_ID}?page=${p}&limit=50`)
  );

  const listings = [first, ...restPages].flatMap((r) => r.data || []);
  const unique = [
    ...new Map(
      listings
        .filter((row) => row.status === "enabled" && Number(row.shop_id) === SHOP_ID)
        .map((row) => [Number(row.id), row])
    ).values(),
  ];

  console.log(`Fetching detailed records for ${unique.length} products...`);
  const details = await batch(unique, 10, async (row) => {
    try {
      const d = await fetchJson(`${API}/products/by-shop-and-id/${SHOP_ID}/${row.id}`);
      return d?.data || row;
    } catch {
      return row;
    }
  });

  const products = details.map(normalizeProduct);

  const branches = (Array.isArray(branchesRes.data) ? branchesRes.data : [])
    .filter((b) => b.status === "enabled")
    .map((b) => ({
      id: Number(b.id),
      name: clean(b.name),
      address: clean(b.address),
      phone: clean(b.phone) || "77755688",
      hours: "Өдөр бүр 12:00 – 20:00",
      image: safeCdn(b.image),
      lat: b.lat ? Number(b.lat) : null,
      lng: b.lng ? Number(b.lng) : null,
    }));

  const deliveryFee =
    toNum(shop.delivery_options?.[0]?.delivery_price) ?? 9000;

  const catalog = {
    importedAt: new Date().toISOString(),
    shop: {
      id: SHOP_ID,
      name: "KUVCAS",
      slogan: clean(shop.description) || "FOR DAILY WEAR. BUILT WITH CARE.",
      phone: clean(shop.phone) || "77755688",
      email: clean(shop.email) || "marketing@kuvcas.com",
      address: "PEACE MALL 6TH FLOOR, 607 · TARA CENTER 2ND FLOOR, B-235",
      logo: localLogo,
      facebookUrl: clean(shop.facebook_url) || "https://www.facebook.com/kuvcas.official/",
      instagramUrl: "https://www.instagram.com/kuvcas/",
      youtubeUrl: clean(shop.youtube_url) || "https://www.youtube.com/",
      paymentRule:
        stripHtml(shop.payment_rule) ||
        "Хэрэглэгч та бараа худалдаж авахдаа QPay, Pocket zero, Sono, банкны карт гэх мэт хэрэгслүүд ашиглан тооцоо хийх боломжтой.",
      deliveryRule:
        stripHtml(shop.delivery_rule) ||
        "Хэрэглэгч таны захиалсан бүтээгдэхүүн ачааллаас хамаарна 24-48 цагийн дотор хүргэгдэх болно. Тухайн өдрийн 18:00 цагаас өмнө захиалга хийвэл маргааш өглөө нь хүргэгдэх байгаа.",
      termsOfService:
        stripHtml(shop.terms_of_service) ||
        "Та бараа бүтээгдэхүүн худалдаж авахаасаа өмнө сонголтоо зөв хийхийг зөвлөж байна, учир нь асуудалгүй барааг буцаах боломжгүй болохыг анхаарна уу. Мөн тухайн авсан барааны хэмжээ томдох эсвэл жижигдэх асуудал гарвал 72 цагийн дотор өөр загвар эсвэл хэмжээгээр солиулах боломжтой байгаа.",
      deliveryFee,
      pickupEnabled: true,
      bankAccount: shop.qpay2_bank?.[0]
        ? {
            bankCode: shop.qpay2_bank[0].account_bank_code,
            accountNumber: shop.qpay2_bank[0].account_number,
            accountName: shop.qpay2_bank[0].account_name,
          }
        : null,
    },
    branches,
    categories,
    products,
  };

  await writeFile("src/data/catalog.json", JSON.stringify(catalog, null, 2), "utf8");

  const typeCounts = {};
  for (const p of products) {
    typeCounts[p.garmentType] = (typeCounts[p.garmentType] || 0) + 1;
  }
  console.log(
    `Saved src/data/catalog.json: ${products.length} products, ${branches.length} branches, garment breakdown:`,
    typeCounts
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
