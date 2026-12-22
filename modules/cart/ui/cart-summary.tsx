"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { cartMoney, cartNumber, type CartLine } from "./cart-model";
import { styles } from "./cart.styles";

export function CartSummary({ items, next }: {
  items: readonly CartLine[];
  next?: { href: string; label: string };
}) {
  const [coupon, setCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const hasItems = items.length > 0;
  const hasPrices = items.every(({ price }) => price !== undefined);
  const count = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce((total, item) => total + (item.price ?? 0) * item.quantity, 0);

  return (
    <aside aria-labelledby="cart-summary" className={styles.summary}>
      <h2 id="cart-summary" className="text-sm font-bold sm:text-base">خلاصه خرید</h2>
      <dl className="grid gap-3">
        <div className={styles.summaryLine}><dt className="text-[#756751]">قیمت کالاها ({cartNumber.format(count)} عدد)</dt><dd className="font-bold">{hasPrices ? cartMoney(subtotal) : "نیاز به استعلام"}</dd></div>
        <div className={`${styles.summaryLine} text-[#537344]`}><dt>تخفیف</dt><dd>{cartMoney(0)}</dd></div>
        <div className={styles.summaryLine}><dt className="text-[#756751]">هزینه ارسال</dt><dd>{hasItems ? "پس از انتخاب روش ارسال" : cartMoney(0)}</dd></div>
      </dl>
      <dl className="grid gap-2 border-y border-[#d7bd94] py-4">
        <dt className="text-xs text-[#756751]">مبلغ قابل پرداخت</dt>
        <dd className="text-end text-sm font-extrabold">{hasItems ? hasPrices ? "پس از محاسبه ارسال" : "نیاز به استعلام" : cartMoney(0)}</dd>
      </dl>
      <form className="grid gap-2" onSubmit={(event) => {
        event.preventDefault();
        if (coupon.trim()) setCouponMessage("اعتبارسنجی کد تخفیف هنوز فعال نیست.");
      }}>
        <label htmlFor="cart-coupon" className="text-xs font-bold">کد تخفیف دارید؟</label>
        <div className="flex items-center gap-2">
          <input id="cart-coupon" value={coupon} onChange={(event) => { setCoupon(event.target.value); setCouponMessage(""); }} placeholder="کد تخفیف" className={styles.input} disabled={!hasItems} />
          <button type="submit" className={styles.outlineButton} disabled={!hasItems || !coupon.trim()}>اعمال</button>
        </div>
        {couponMessage && <p role="status" className="text-xs text-[#756751]">{couponMessage}</p>}
      </form>
      {hasItems && next ? <Link href={next.href} className={styles.checkout}>{next.label}<ArrowLeft size={16} aria-hidden="true" /></Link>
        : <button type="button" className={styles.checkout} disabled>ادامه فرآیند خرید <ArrowLeft size={16} aria-hidden="true" /></button>}
      <p className="text-center text-[11px] leading-5 text-[#756751]">هزینه ارسال و مبلغ نهایی در مرحله بعد مشخص می‌شود.</p>
    </aside>
  );
}
