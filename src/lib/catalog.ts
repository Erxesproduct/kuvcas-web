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
    label: "МАЛГАЙТАЙ ЦАМЦ",
    mnLabel: "Hoodies",
    phrase: "Heavyweight structured silhouettes built for cold nights and dark street expression.",
    editorialImage: "/images/hero-kuvcas.webp",
    subcategories: ["Zip Hoodie", "Fleece Lined", "Unlined Hoodie", "Reflective"],
  },
  {
    slug: "t-shirts",
    index: "02",
    label: "ФУТБОЛК",
    mnLabel: "T-Shirts",
    phrase: "Bold underground graphic prints on high-density cotton with relaxed drape.",
    editorialImage: "/images/hero-campaign.webp",
    subcategories: ["Graphic Tee", "Heavy Cotton", "Unisex Oversized"],
  },
  {
    slug: "sweatshirts",
    index: "03",
    label: "ЦАМЦ & СҮЛЖМЭЛ",
    mnLabel: "Sweatshirts",
    phrase: "Textured waffle knits and architectural layering staples in deep shadow tones.",
    editorialImage: "/images/editorial-dark.webp",
    subcategories: ["Waffle Knit", "Crewneck", "Polo Sweatshirt"],
  },
  {
    slug: "jackets",
    index: "04",
    label: "ГАДУУР ХУВЦАС",
    mnLabel: "Jackets",
    phrase: "Reflective detailing and sharp winter silhouettes engineered for Ulaanbaatar streets.",
    editorialImage: "/images/editorial-dark.webp",
    subcategories: ["Puffer Jacket", "Reflective Shell", "Bomber & Vest"],
  },
  {
    slug: "pants",
    index: "05",
    label: "ӨМД & КАРГО",
    mnLabel: "Pants & Cargo",
    phrase: "Wide-leg utility cargos and grounded everyday streetwear trousers.",
    editorialImage: "/images/hero-campaign.webp",
    subcategories: ["Wide Cargo", "Fleece Pants", "Relaxed Trousers"],
  },
  {
    slug: "shorts",
    index: "06",
    label: "ШОРТ",
    mnLabel: "Shorts",
    phrase: "Relaxed-cut dark streetwear shorts designed for warm-season movement.",
    editorialImage: "/images/hero-campaign.webp",
    subcategories: ["Streetwear Shorts", "Unisex Everyday"],
  },
  {
    slug: "beanies",
    index: "07",
    label: "МАЛГАЙ",
    mnLabel: "Beanies",
    phrase: "Sculpted thorn knitwear and heavyweight wool headwear.",
    editorialImage: "/images/hero-kuvcas.webp",
    subcategories: ["Thorn Beanie", "Wool Knit", "Winter Cap"],
  },
  {
    slug: "accessories",
    index: "08",
    label: "ГОЁЛ & ДАГАЛДАХ",
    mnLabel: "Accessories",
    phrase: "Dark silver hardware and Mongolian heritage emblems cast in chrome finishes.",
    editorialImage: "/images/editorial-dark.webp",
    subcategories: ["Silver Necklace", "Heritage Emblem", "Chrome Objects"],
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
    description: "High-density fleece & sharp underground graphic attitude.",
  },
  {
    slug: "thorn",
    title: "THORN",
    subtitle: "SHARP IDENTITY",
    description: "Sculpted knit textures and unmistakable thorn silhouettes.",
  },
  {
    slug: "void",
    title: "VOID",
    subtitle: "MINIMAL DARKNESS",
    description: "Pure black essential forms stripped of unnecessary noise.",
  },
  {
    slug: "butterfly",
    title: "BUTTERFLY",
    subtitle: "REBELLION IN MOTION",
    description: "Signature heavyweight hoodies built around movement and contrast.",
  },
  {
    slug: "built-to-survive",
    title: "BUILT TO SURVIVE",
    subtitle: "STREET CULTURE",
    description: "Daily durability forged for Ulaanbaatar urban life.",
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
