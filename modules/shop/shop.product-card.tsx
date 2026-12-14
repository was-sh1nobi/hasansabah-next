"use client";

import Link from "next/link";
import { cartService, useCart } from "@/modules/cart/store";
import { cartMoney, cartNumber } from "@/modules/cart/ui/cart-model";
import { toggleShopFavorite } from "./shop.favorites";
import { ShopIcon } from "./shop.icons";
import { ShopImage } from "./shop.image";
import type { ShopProduct } from "./shop.types";
import styles from "./shop.module.css";

export function ShopProductCard({ product, favorite }: { product: ShopProduct; favorite: boolean }) {
  const quantity = useCart()[product.id] ?? 0;
  const orderable = product.inStock !== false;

  return (
    <article className={styles.card} aria-labelledby={`product-${product.id}`}>
      <div className={styles.productBadges}>
        <span className={styles.weightBadge}>{product.weightLabel}</span>
        {product.premium && <span className={styles.premiumBadge}>پریمیوم</span>}
      </div>
      <button
        type="button"
        className={styles.favorite}
        aria-label={`علاقه‌مندی ${product.name}، ${product.weightLabel}`}
        aria-pressed={favorite}
        onClick={() => toggleShopFavorite(product.id)}
      >
        <ShopIcon name="heart" />
      </button>
      <ShopImage src={product.image} />
      <div className={styles.productDetails}>
        <h2 id={`product-${product.id}`}>{product.name}</h2>
        <p>{product.price === undefined ? "قیمت روز" : cartMoney(product.price)}</p>
      </div>
      <button
        type="button"
        className={styles.add}
        aria-label={`افزودن ${product.name}، ${product.weightLabel} به سبد خرید`}
        disabled={!orderable || quantity >= 99}
        onClick={() => cartService.add(product.id)}
      >
        <ShopIcon name="basket" />
        {orderable ? "افزودن به سبد خرید" : "ناموجود"}
      </button>
      {quantity > 0 && <Link href="/dashboard/cart" className={styles.cartStatus}>{cartNumber.format(quantity)} عدد در سبد خرید</Link>}
    </article>
  );
}
