"use client";

import Link from "next/link";
import { useCart } from "@/modules/cart/store";
import { cartNumber } from "@/modules/cart/ui/cart-model";
import { ShopIcon } from "./shop.icons";
import { styles } from "./shop.styles";

export function ShopCatalogActions({ favoritesOnly }: { favoritesOnly: boolean }) {
  const cart = useCart();
  const count = Object.values(cart).reduce((total, quantity) => total + quantity, 0);

  return (
    <div className={styles.catalogActions}>
      <a className={styles.catalogControl} href={favoritesOnly ? "#catalog" : "#favorites"} aria-current={favoritesOnly ? "true" : undefined} aria-label={favoritesOnly ? "همهٔ محصولات" : "علاقه‌مندی‌ها"}>
        <ShopIcon name="heart" />
      </a>
      <Link className={styles.catalogControl} href="/dashboard/cart" aria-label={count ? `سبد خرید، ${cartNumber.format(count)} کالا` : "سبد خرید"}>
        <ShopIcon name="basket" />
        {count > 0 && <span className={styles.catalogCartCount} aria-hidden="true">{cartNumber.format(count)}</span>}
      </Link>
    </div>
  );
}
