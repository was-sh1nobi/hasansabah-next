import type { ShopProduct } from "./shop.types";

// Add each product's public image URL to `image` when the photos are ready.
export const SHOP_PRODUCTS: ShopProduct[] = [
  { id: "local-5", name: "برنج محلی حسن صباح", weightLabel: "بسته ۵ کیلوگرم" },
  {
    id: "hashemi-10",
    name: "برنج هاشمی حسن صباح",
    weightLabel: "بسته ۱۰ کیلوگرم",
    image: "/products-pic/10kg-org.webp",
  },
  {
    id: "local-20",
    name: "برنج محلی حسن صباح",
    weightLabel: "بسته ۲۰ کیلوگرم",
  },
];

export const SHOP_FILTER_GROUPS = [
  {
    name: "rice-type",
    title: "نوع برنج",
    options: [
      { value: "hashemi", label: "هاشمی" },
      { value: "local", label: "محلی" },
    ],
  },
  {
    name: "weight",
    title: "وزن بسته‌بندی",
    options: [
      { value: "5", label: "۵ کیلوگرم" },
      { value: "10", label: "۱۰ کیلوگرم" },
      { value: "20", label: "۲۰ کیلوگرم" },
    ],
  },
  {
    name: "availability",
    title: "وضعیت موجودی",
    options: [{ value: "in-stock", label: "موجود" }],
  },
];

export const SHOP_PRICE_RANGE = { min: 0, max: 5_000_000, step: 100_000 };
