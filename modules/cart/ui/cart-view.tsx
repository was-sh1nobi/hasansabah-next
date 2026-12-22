"use client";

import Link from "next/link";
import { useUser } from "@/modules/account/ui/user-provider";
import { SHOP_PRODUCTS } from "@/modules/shop/shop.data";
import { ShopIcon } from "@/modules/shop/shop.icons";
import { cartService, useCart } from "@/modules/cart/store";
import { loginHref } from "@/modules/account/navigation";

import { CartItem } from "./cart-item";
import { cartNumber } from "./cart-model";
import { CartSummary } from "./cart-summary";
import { styles } from "./cart.styles";

export function CartView() {
  const cart = useCart();
  const { status } = useUser();
  const items = SHOP_PRODUCTS.flatMap((product) => cart[product.id] ? [{ ...product, quantity: cart[product.id] }] : []);
  const checkout = status === "authenticated"
    ? { href: "/dashboard/preferences", label: "ادامه فرآیند خرید" }
    : { href: loginHref("/dashboard/cart"), label: "ورود برای ادامه خرید" };

  return (
    <div className={styles.grid}>
      <section aria-labelledby="cart-items" className={styles.listPanel}>
        <h2 id="cart-items" className={styles.listHeader}>کالاها ({cartNumber.format(items.length)} کالا)</h2>
        {items.length > 0 ? (
          <ul className={styles.list}>
            {items.map((item) => (
              <CartItem key={item.id} item={item}
                onQuantity={(quantity) => cartService.setQuantity(item.id, quantity)}
                onRemove={() => cartService.remove([item.id])} />
            ))}
          </ul>
        ) : (
          <div className="grid min-h-40 justify-items-center content-center gap-3 px-4 py-8 text-center text-sm text-[#756751]">
            <ShopIcon name="basket" />
            <p>سبد خرید شما خالی است.</p>
          </div>
        )}
        <div className={styles.footer}>
          <button type="button" className={styles.outlineButton} disabled={!items.length} onClick={() => cartService.remove(items.map(({ id }) => id))}>خالی کردن سبد خرید</button>
          <Link href="/shop" className="text-xs font-bold transition-colors hover:text-olive focus-visible:outline-2 focus-visible:outline-gold">ادامه خرید</Link>
        </div>
      </section>
      <CartSummary items={items} next={status === "checking" ? undefined : checkout} />
    </div>
  );
}
