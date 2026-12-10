import rawCatalog from "@/data/catalog.json";
import type { Catalog, Category, GarmentType, Product, ProductVariant } from "./types";

export const catalog = rawCatalog as unknown as Catalog;

export interface GarmentCategoryMeta {
  slug: GarmentType | "womens";
  index: string;
  label: string;
  mnLabel: string;
  phrase: string;
  editorialImage: string;
  subcategories: string[];
}

export const GARMENT_CATEGORIES: GarmentCategoryMeta[] = [
  {
    slug: "hoodies",
    index: "01",
    label: "HOODIES",
    mnLabel: "Малгайтай цамц",
    phrase: "HEAVYWEIGHT SILHOUETTES BUILT FOR COLD NIGHTS.",
    editorialImage: "/images/hero-kuvcas.jpg",
    subcategories: ["Zip-Up Hoodies", "Үслэг дотортой", "Доторгүй / Street Fit", "Reflective"],
  },
  {
    slug: "t-shirts",
    index: "02",
    label: "T-SHIRTS",
    mnLabel: "Футболк",
    phrase: "BOLD GRAPHIC ATTITUDE. EVERYDAY COMFORT.",
    editorialImage: "/images/hero-campaign.jpg",
    subcategories: ["Graphic Tees", "Premium Heavyweight", "Unisex Boxy Fit"],
  },
  {
    slug: "sweatshirts",
    index: "03",
    label: "SWEATSHIRTS",
    mnLabel: "Цамц & Сүлжмэл",
    phrase: "STRUCTURED KNITS & LAYERED TEXTURES.",
    editorialImage: "/images/editorial-dark.jpg",
    subcategories: ["Waffle Sweatshirts", "Knit Sweaters", "Polo Sweatshirts"],
  },
  {
    slug: "jackets",
    index: "04",
    label: "JACKETS",
    mnLabel: "Гадуур хувцас",
    phrase: "ENGINEERED OUTERWEAR WITH SILVER REFLECTION.",
    editorialImage: "/images/editorial-dark.jpg",
    subcategories: ["Puffer Jackets", "Reflective Outerwear", "Bombers & Vests"],
  },
  {
    slug: "pants",
    index: "05",
    label: "PANTS",
    mnLabel: "Өмд & Карго",
    phrase: "WIDE-LEG CARGO & UTILITY PROPORTIONS.",
    editorialImage: "/images/hero-campaign.jpg",
    subcategories: ["Wide Leg Cargo", "Sweatpants", "Lyocell & Tailored"],
  },
  {
    slug: "shorts",
    index: "06",
    label: "SHORTS",
    mnLabel: "Шорт",
    phrase: "RELAXED CUTS FOR WARM STREET LAYERS.",
    editorialImage: "/images/hero-campaign.jpg",
    subcategories: ["Street Shorts", "Unisex Everyday"],
  },
  {
    slug: "beanies",
    index: "07",
    label: "BEANIES",
    mnLabel: "Малгай",
    phrase: "SHARP DETAILING. WOOL & RIBBED KNIT.",
    editorialImage: "/images/hero-kuvcas.jpg",
    subcategories: ["Thorn Beanie", "Ribbed Wool Beanie", "Winter Headwear"],
  },
  {
    slug: "accessories",
    index: "08",
    label: "ACCESSORIES",
    mnLabel: "Гоёл & Дагалдах",
    phrase: "DARK SILVER SYMBOLS & MONGOLIAN HERITAGE.",
    editorialImage: "/images/editorial-dark.jpg",
    subcategories: ["Silver Necklaces", "Mongolian Motifs", "Street Essentials"],
  },
];

export interface CampaignDirection {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  productId: number | null;
}

const CAMPAIGN_DEFS: Omit<CampaignDirection, "productId">[] = [
  {
    slug: "venom",
    title: "VENOM",
    subtitle: "DARK ENERGY",
    description: "Өндөр нягтралтай даавуу, хурц график илэрхийлэл.",
  },
  {
    slug: "thorn",
    title: "THORN",
    subtitle: "SHARP IDENTITY",
    description: "Ноосон бүтэц ба өвөрмөц өргөсөн хэв маяг.",
  },
  {
    slug: "void",
    title: "VOID",
    subtitle: "MINIMAL DARKNESS",
    description: "Илүүц чимэглэлгүй, цэвэр хар силуэт.",
  },
  {
    slug: "butterfly",
    title: "BUTTERFLY",
    subtitle: "REBELLION IN MOTION",
    description: "Эрх чөлөө ба хөдөлгөөний тэмдэг болсон малгайтай цамц.",
  },
  {
    slug: "built-to-survive",
    title: "BUILT TO SURVIVE",
    subtitle: "STREET CULTURE",
    description: "Өдөр тутмын эдэлгээ, хотын соёлын илэрхийлэл.",
  },
];

export function getAllProducts(): Product[] {
  return catalog.products;
}

export function getProductById(id: number): Product | undefined {
  return catalog.products.find((p) => p.id === id);
}

export function getZochilCategories(): Category[] {
  return catalog.categories;
}

export function getProductsByGarment(slug: GarmentType | "womens"): Product[] {
  if (slug === "womens") {
    return catalog.products.filter((p) => p.isWomens);
  }
  return catalog.products.filter((p) => p.garmentType === slug);
}

export function getGarmentCount(slug: GarmentType | "womens"): number {
  return getProductsByGarment(slug).length;
}

export function getVerifiedCampaigns(): (CampaignDirection & { product: Product })[] {
  const out: (CampaignDirection & { product: Product })[] = [];
  for (const def of CAMPAIGN_DEFS) {
    const match = catalog.products.find((p) => p.campaignSlug === def.slug && Boolean(p.thumbnail));
    if (match) {
      out.push({ ...def, productId: match.id, product: match });
    }
  }
  return out;
}

export interface EffectivePricing {
  currentPrice: number | null;
  originalPrice: number | null;
  isOnSale: boolean;
  discountPercent: number;
}

export function getEffectivePricing(
  item: Pick<Product | ProductVariant, "price" | "salePrice" | "saleStartsAt" | "saleEndsAt">
): EffectivePricing {
  const base = item.price;
  const sale = item.salePrice;
  if (base === null) {
    return { currentPrice: null, originalPrice: null, isOnSale: false, discountPercent: 0 };
  }
  if (sale !== null && sale > 0 && sale < base) {
    const now = Date.now();
    const afterStart = !item.saleStartsAt || Date.parse(item.saleStartsAt) <= now;
    const beforeEnd = !item.saleEndsAt || Date.parse(item.saleEndsAt) >= now;
    if (afterStart && beforeEnd) {
      return {
        currentPrice: sale,
        originalPrice: base,
        isOnSale: true,
        discountPercent: Math.round(((base - sale) / base) * 100),
      };
    }
  }
  return { currentPrice: base, originalPrice: null, isOnSale: false, discountPercent: 0 };
}

export function formatMnt(amount: number | null): string {
  if (amount === null || !Number.isFinite(amount)) return "Үнэ тодруулах";
  return `${Math.round(amount).toLocaleString("en-US")}₮`;
}

export function getDistinctSizes(): string[] {
  const set = new Set<string>();
  for (const p of catalog.products) {
    for (const s of p.sizes) set.add(s);
  }
  return [...set];
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return catalog.products
    .filter((p) => p.id !== product.id && Boolean(p.thumbnail))
    .sort((a, b) => {
      const sameType = Number(b.garmentType === product.garmentType) - Number(a.garmentType === product.garmentType);
      if (sameType !== 0) return sameType;
      const inStockDiff = Number(b.inStock) - Number(a.inStock);
      if (inStockDiff !== 0) return inStockDiff;
      return Date.parse(b.createdAt || "0") - Date.parse(a.createdAt || "0");
    })
    .slice(0, limit);
}

/**
 * Deduplicated homepage collections featuring verified signature pieces first.
 */
export function getHomepageCurated() {
  const used = new Set<number>();

  const takeByIds = (preferredIds: number[], fallbackPool: Product[], count: number) => {
    const out: Product[] = [];
    for (const id of preferredIds) {
      const found = catalog.products.find((p) => p.id === id && Boolean(p.thumbnail));
      if (found && !used.has(found.id)) {
        used.add(found.id);
        out.push(found);
        if (out.length >= count) return out;
      }
    }
    for (const p of fallbackPool) {
      if (used.has(p.id) || !p.thumbnail) continue;
      used.add(p.id);
      out.push(p);
      if (out.length >= count) break;
    }
    return out;
  };

  // Signature NEW DROP / 001 pieces verified in kuvcas.com live catalog
  const dropPreferredIds = [
    1010635, // REFLECTIVE PUFFER JACKET
    987600,  // AURA ZIP-UP HOODIE / PREMIUM
    987597,  // BUTTERFLY HOODIE
    983470,  // VENOM PREMIUM TEE
    1005340, // THORN BEANIE
    963713,  // VOID
    933483,  // REFLECTIVE HOODIE
    860243,  // CRYSTAL ZIP UP HOODIE
  ];
  const newestPool = [...catalog.products].sort(
    (a, b) => Date.parse(b.createdAt || "0") - Date.parse(a.createdAt || "0")
  );
  const newDrop = takeByIds(dropPreferredIds, newestPool, 8);

  // Dark Silver Jewelry & Street Essentials (excluding already used)
  const silverAccessories = takeByIds(
    [925623, 925620, 925621, 1005342],
    catalog.products.filter(
      (p) => p.garmentType === "accessories" || p.garmentType === "beanies"
    ),
    4
  );

  // Ready-to-ship in-stock streetwear essentials (deduplicated)
  const inStockPool = catalog.products
    .filter((p) => p.inStock && Boolean(p.thumbnail))
    .sort((a, b) => Date.parse(b.createdAt || "0") - Date.parse(a.createdAt || "0"));
  const readyToShip = takeByIds([], inStockPool, 4);

  return { newDrop, silverAccessories, readyToShip };
}
