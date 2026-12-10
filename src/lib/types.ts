export type GarmentType =
  | "hoodies"
  | "t-shirts"
  | "sweatshirts"
  | "jackets"
  | "pants"
  | "shorts"
  | "beanies"
  | "accessories";

export interface Category {
  id: number;
  name: string;
  parentId: number | null;
  image: string | null;
  children: Category[];
}

export interface ProductVariantOption {
  label: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  options: ProductVariantOption[];
  image: string | null;
  sku: string | null;
  stock: number | null;
  price: number | null;
  salePrice: number | null;
  saleStartsAt: string | null;
  saleEndsAt: string | null;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  specs: string;
  sku: string | null;
  categoryId: number;
  categoryIds: number[];
  garmentType: GarmentType;
  isWomens: boolean;
  campaignSlug: string | null;
  sizes: string[];
  colors: string[];
  featured: boolean;
  createdAt: string;
  stock: number | null;
  inStock: boolean;
  price: number | null;
  salePrice: number | null;
  saleStartsAt: string | null;
  saleEndsAt: string | null;
  images: string[];
  thumbnail: string | null;
  hoverImage: string | null;
  variants: ProductVariant[];
  sourceUrl: string;
}

export interface BranchInfo {
  id: number;
  name: string;
  address: string;
  phone: string;
  hours: string;
  image: string | null;
  lat: number | null;
  lng: number | null;
}

export interface ShopInfo {
  id: number;
  name: string;
  slogan: string;
  phone: string;
  email: string;
  address: string;
  logo: string | null;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  paymentRule: string;
  deliveryRule: string;
  termsOfService: string;
  deliveryFee: number;
  pickupEnabled: boolean;
  bankAccount: {
    bankCode: string;
    accountNumber: string;
    accountName: string;
  } | null;
}

export interface Catalog {
  importedAt: string;
  shop: ShopInfo;
  branches: BranchInfo[];
  categories: Category[];
  products: Product[];
}

export interface CartItem {
  productId: number;
  variantId?: string;
  variantLabel?: string;
  name: string;
  image: string | null;
  unitPrice: number;
  originalPrice: number | null;
  quantity: number;
}

export type DeliveryZoneId =
  | "ub_standard"
  | "pickup_peace_mall"
  | "pickup_tara_center"
  | "countryside_post";

export type OrderStatusCode =
  | "pending_payment"
  | "confirmed"
  | "packing"
  | "out_for_delivery"
  | "ready_for_pickup"
  | "delivered"
  | "size_exchange_72h";

export type PaymentMethodId = "qpay" | "pocket_zero" | "sono" | "bank_card";

export interface SavedOrder {
  orderNumber: string;
  createdAt: string;
  status: OrderStatusCode;
  customerType: "individual" | "company";
  customerName: string;
  regNo: string;
  phone: string;
  email: string;
  address: string;
  deliveryZone: DeliveryZoneId;
  paymentMethod: PaymentMethodId;
  note: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number | null;
  deliveryLabel: string;
  total: number;
}
