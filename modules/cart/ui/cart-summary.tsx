import Link from "next/link";
import shared from "@/modules/dashboard/ui/dashboard-surface.module.css";
import { cartMoney, type CartLine } from "./cart-model";

export function CartSummary({ selected, next }: {
  selected: readonly CartLine[];
  next?: { href: string; label: string };
}) {
  const hasSelection = selected.length > 0;
  const hasPrices = selected.every(({ price }) => price !== undefined);
  const subtotal = selected.reduce((total, item) => total + (item.price ?? 0) * item.quantity, 0);
  return (
    <aside aria-labelledby="cart-summary" className="grid gap-3">
      <section className={`${shared.frame} px-4 py-6 sm:px-6`}>
        <h2 id="cart-summary" className="font-display border-b border-olive/25 pb-3 text-2xl text-olive-dark">خلاصه سفارش</h2>
        <dl className="mt-4 grid gap-4 text-sm">
          <div className="flex flex-wrap justify-between gap-2"><dt>جمع مبلغ محصولات</dt><dd className="font-bold">{hasPrices ? cartMoney(subtotal) : "نیاز به استعلام"}</dd></div>
          <div className="flex flex-wrap justify-between gap-2"><dt>هزینه ارسال</dt><dd>پس از انتخاب روش ارسال</dd></div>
          <div className="flex flex-wrap justify-between gap-2 border-t border-olive/25 pt-4 font-bold"><dt>مبلغ نهایی</dt><dd>{hasSelection ? "پس از محاسبه ارسال" : cartMoney(0)}</dd></div>
        </dl>
      </section>
      {hasSelection && next && <Link href={next.href} className="rounded-full bg-olive-dark px-4 py-3 text-center text-sm font-bold text-cream hover:bg-olive">{next.label}</Link>}
    </aside>
  );
}
