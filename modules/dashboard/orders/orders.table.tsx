import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart, cartService } from "@/modules/cart/store";
import type { Order } from "@/modules/dashboard/model";
import { date, findOrderProduct, number, orderHref, statusLabel } from "./orders.model";
import { OrderProducts } from "./orders.products";
import { styles } from "./orders.styles";

export function OrdersTable({ orders, hasOrders, onReset }: { orders: readonly Order[]; hasOrders: boolean; onReset: () => void }) {
  const router = useRouter();
  const cart = useCart();

  function reorder(order: Order) {
    const quantities: Record<string, number> = {};
    for (const item of order.items ?? []) {
      const product = findOrderProduct(item);
      if (product && Number.isSafeInteger(item.quantity) && item.quantity > 0) {
        quantities[product.id] = (quantities[product.id] ?? 0) + item.quantity;
      }
    }
    const items = Object.entries(quantities);
    if (!items.length) { router.push("/shop"); return; }
    for (const [id, quantity] of items) cartService.setQuantity(id, (cart[id] ?? 0) + quantity);
    router.push("/dashboard/cart");
  }

  return (
    <div className={styles.tableScroll} role="region" aria-label="جدول سفارش‌ها" tabIndex={0}>
      <table className={styles.table}>
        <caption className="sr-only">سفارش‌های ثبت شده</caption>
        <thead>
          <tr>{["شماره سفارش", "تاریخ ثبت", "محصولات", "مبلغ کل", "وضعیت ارسال", "عملیات"].map((label) => <th key={label} scope="col">{label}</th>)}</tr>
        </thead>
        <tbody>
          {orders.map((order) => {
            const cancelled = order.status === "cancelled";
            const delivered = order.status === "delivered";
            return (
              <tr key={order.id} className="transition-colors hover:bg-[#f4e5c7]">
                <th scope="row"><bdi>#{order.id}</bdi></th>
                <td className="whitespace-nowrap"><time dateTime={order.date}>{date.format(new Date(order.date))}</time></td>
                <td><OrderProducts order={order} /></td>
                <td className="whitespace-nowrap"><bdi>{number.format(order.total)}</bdi> تومان</td>
                <td><span className={styles.badge} data-status={order.status}>{statusLabel(order.status)}</span></td>
                <td>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {cancelled ? (
                      <button type="button" className={styles.action} onClick={() => reorder(order)}>خرید مجدد</button>
                    ) : (
                      <Link href={orderHref(order.id, delivered ? "invoice" : "tracking")} className={delivered ? styles.action : styles.primaryAction}>
                        {delivered ? "مشاهده فاکتور" : "پیگیری سفارش"}
                      </Link>
                    )}
                    <Link href={orderHref(order.id)} className={styles.action}>جزئیات</Link>
                  </div>
                </td>
              </tr>
            );
          })}
          {!orders.length && <tr><td colSpan={6}>
            <div className="grid min-h-32 place-content-center justify-items-center gap-3 text-center text-sm text-[#756751]" role="status">
              <p>{hasOrders ? "سفارشی با این فیلترها پیدا نشد." : "هنوز سفارشی ثبت نکرده‌اید."}</p>
              {hasOrders ? <button type="button" onClick={onReset} className={styles.action}>پاک کردن فیلترها</button> : <Link className={styles.action} href="/shop">مشاهده محصولات</Link>}
            </div>
          </td></tr>}
        </tbody>
      </table>
    </div>
  );
}
