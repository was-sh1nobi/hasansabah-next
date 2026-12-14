import type { ShopProduct } from "./shop.types";

export const HASAN_SABAH_RICE: ShopProduct = {
  // Keep the existing ID for saved carts and favorites.
  id: "hashemi-10",
  name: "برنج حسن صباح",
  weightLabel: "بسته ۱۰ کیلوگرم",
  weight: "10",
  category: "hasan-sabah",
  region: "alamut",
  premium: true,
  image: "/products-pic/products/Compressed/10kg-realbag-compressed.webp",
};

export const SHOP_PRODUCTS: ShopProduct[] = [HASAN_SABAH_RICE];

export const SHOP_FILTER_GROUPS = [
  {
    name: "category",
    title: "دسته‌بندی‌ها",
    options: [{ value: HASAN_SABAH_RICE.category, label: HASAN_SABAH_RICE.name }],
  },
  {
    name: "weight",
    title: "وزن بسته",
    options: [{ value: HASAN_SABAH_RICE.weight, label: "۱۰ کیلوگرم" }],
  },
  {
    name: "region",
    title: "منطقه کشت",
    options: [{ value: "alamut", label: "الموت قزوین" }],
  },
] as const;

export const SHOP_PRICE_RANGE = { min: 0, max: 5_000_000, step: 50_000 };
