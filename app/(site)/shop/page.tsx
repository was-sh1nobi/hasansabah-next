import type { Metadata } from "next";

import { ShopCatalog } from "@/modules/shop/shop.catalog";
import { ShopArtwork } from "@/modules/shop/shop.artwork";
import { ShopHero } from "@/modules/shop/shop.hero";
import { styles } from "@/modules/shop/shop.styles";

export const metadata: Metadata = {
  title: "خرید برنج | دکان برنج حسن صباح",
  description:
    "خرید برنج حسن صباح در بستهٔ ۱۰ کیلوگرمی از فروشگاه رسمی حسن صباح.",
};

export default function ShopPage() {
  return (
    <main className={styles.page}>
      <ShopArtwork />
      <div className={styles.inner}>
        <ShopHero />
        <ShopCatalog />
      </div>
    </main>
  );
}
