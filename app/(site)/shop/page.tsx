import type { Metadata } from "next";

import { ShopCatalog } from "@/modules/shop/shop.catalog";
import { ShopHero } from "@/modules/shop/shop.hero";

export const metadata: Metadata = {
  title: "خرید برنج | دکان برنج حسن صباح",
  description:
    "دکان برنج حسن صباح؛ برنج محلی و هاشمی در بسته‌های ۵، ۱۰ و ۲۰ کیلوگرمی. برنج اصیل، برای سفره خانه شما.",
};

export default function ShopPage() {
  return (
    <main
      className="text-ink mx-auto max-w-[1440px] px-6 pt-28 pb-10 sm:px-8 sm:pt-30 sm:pb-12"
      dir="rtl"
      lang="fa"
    >
      <ShopHero image="/side-pics/dokan-side.webp" />
      <ShopCatalog />
    </main>
  );
}
