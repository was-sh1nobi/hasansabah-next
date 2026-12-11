"use client";

import Link from "next/link";
import { useState } from "react";
import { useUser } from "@/modules/account/ui/user-provider";
import { DashboardHeader } from "@/modules/dashboard/ui/dashboard-header";
import { HomepageOrnament } from "@/modules/site/home/homepage.divider";
import { SHOP_PRODUCTS } from "@/modules/shop/shop.data";
import { ShopIcon } from "@/modules/shop/shop.icons";
import { cartService, useCart } from "@/modules/cart/store";
import { loginHref } from "@/modules/account/navigation";
import shared from "@/modules/dashboard/ui/dashboard-surface.module.css";

import { CartItem } from "./cart-item";
import { cartNumber } from "./cart-model";
import { CartSummary } from "./cart-summary";

export function CartView() {
  const cart = useCart();
  const { status } = useUser();
  const [excluded, setExcluded] = useState<ReadonlySet<string>>(new Set());
  const items = SHOP_PRODUCTS.flatMap((product) => cart[product.id] ? [{ ...product, quantity: cart[product.id] }] : []);
  const selected = items.filter(({ id }) => !excluded.has(id));
  const hasSelection = selected.length > 0;
  const allSelected = items.length > 0 && selected.length === items.length;
  const checkout = status === "authenticated"
    ? { href: "/dashboard/preferences", label: "ادامه به ارسال و پرداخت" }
    : { href: loginHref("/dashboard/cart"), label: "ورود برای ادامه خرید" };

  function toggle(id: string) {
    setExcluded((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function remove(ids: string[]) {
    cartService.remove(ids);
    setExcluded((previous) => {
      const next = new Set(previous);
      ids.forEach((id) => next.delete(id));
      return next;
    });
  }

  return (
    <div className={shared.page}>
      <DashboardHeader title="سبد خرید" description="محصولات انتخاب‌شده و تعداد بسته‌ها را بررسی کنید." breadcrumb="سبد خرید" />
      {items.length === 0 ? (
        <section className={`${shared.frame} grid justify-items-center gap-4 px-5 py-12 text-center`}>
          <ShopIcon name="basket" />
          <p>سبد خرید شما خالی است.</p>
          <Link href="/shop" className="rounded-full bg-olive-dark px-5 py-2 text-sm text-cream">مشاهده محصولات</Link>
        </section>
      ) : (
        <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
          <section aria-label="محصولات سبد خرید" className={`${shared.frame} min-w-0 px-3 py-5 sm:px-5 sm:py-6`}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-olive/25 pb-3 text-sm">
              <label className="flex items-center gap-2 font-bold">
                <input type="checkbox" className="size-4 accent-olive-dark" aria-label="انتخاب همه محصولات" checked={allSelected} onChange={() => setExcluded(new Set(allSelected ? items.map(({ id }) => id) : []))} />
                {cartNumber.format(items.length)} محصول در سبد خرید
              </label>
              <button type="button" className="cursor-pointer text-xs text-red-800 disabled:cursor-default disabled:opacity-50" disabled={!hasSelection} onClick={() => remove(selected.map(({ id }) => id))}>حذف موارد انتخاب‌شده</button>
            </div>
            <ul className="grid gap-2">
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  selected={!excluded.has(item.id)}
                  onSelect={() => toggle(item.id)}
                  onQuantity={(quantity) => cartService.setQuantity(item.id, quantity)}
                  onRemove={() => remove([item.id])}
                />
              ))}
            </ul>
            <div aria-hidden="true" className="mt-5 flex justify-center text-gold"><HomepageOrnament /></div>
          </section>
          <CartSummary selected={selected} next={status === "checking" ? undefined : checkout} />
        </div>
      )}
    </div>
  );
}
