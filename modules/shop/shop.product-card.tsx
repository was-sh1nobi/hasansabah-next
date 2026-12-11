"use client";

import Link from "next/link";
import { cartService, useCart } from "@/modules/cart/store";
import { ShopIcon } from "./shop.icons";
import { ShopImage } from "./shop.image";
import type { ShopProduct } from "./shop.types";

type Props = {
  product: ShopProduct;
  onAdd?: (productId: string) => void;
};

export function ShopProductCard({ product, onAdd }: Props) {
  const quantity = useCart()[product.id] ?? 0;
  return (
    <article
      className="flex h-full flex-col"
      aria-labelledby={`product-${product.id}`}
    >
      <ShopImage src={product.image} alt={product.name} />
      <div className="flex flex-1 flex-col items-center pt-5 text-center">
        <h2
          id={`product-${product.id}`}
          className="font-display text-[28px] leading-normal sm:text-2xl min-[75rem]:text-[clamp(22px,1.8vw,28px)]"
        >
          {product.name}
        </h2>
        <p className="mt-1 text-[15px] leading-[1.8]">
          {product.weightLabel}
        </p>
        <p className="border-olive/30 mt-3 mb-4 w-4/5 border-t pt-2 text-base font-medium">
          قیمت روز
        </p>
        <button
          type="button"
          className="bg-olive-dark text-cream enabled:hover:bg-olive focus-visible:outline-olive mt-auto inline-flex min-h-11 w-full max-w-[220px] items-center justify-center gap-2 rounded-full px-5 py-2 text-[13px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-not-allowed sm:min-h-10 sm:px-2 sm:text-[11px] min-[75rem]:gap-3 min-[75rem]:px-4 min-[75rem]:text-xs"
          disabled={quantity >= 99}
          aria-label={`افزودن ${product.name}، ${product.weightLabel} به سبد خرید`}
          onClick={() => onAdd ? onAdd(product.id) : cartService.add(product.id)}
        >
          <ShopIcon name="basket" />
          <span>افزودن به سبد خرید</span>
        </button>
        {quantity > 0 && <Link href="/dashboard/cart" className="mt-2 text-xs underline">{quantity.toLocaleString("fa-IR")} عدد در سبد خرید</Link>}
      </div>
    </article>
  );
}
