import type { Order } from "@/modules/dashboard/model";

const number = new Intl.NumberFormat("fa-IR");
const date = new Intl.DateTimeFormat("fa-IR", { dateStyle: "long", timeZone: "UTC" });

export function OrderList({ orders }: { orders: Order[] }) {
  return (
    <ul className="grid gap-3">
      {orders.map((order) => {
        const delivered = order.status === "delivered";

        return (
          <li key={order.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-olive-dark/20 bg-cream/55 p-3 sm:p-4">
            <div>
              <p className="text-sm font-bold">سفارش <bdi>{order.id}</bdi></p>
              <time dateTime={order.date} className="mt-1 block text-xs text-ink-muted">
                {date.format(new Date(order.date))}
              </time>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold">{number.format(order.total)} تومان</p>
              <p className="text-xs text-olive-dark">{delivered ? "تحویل‌شده" : order.status === "shipping" ? "در حال ارسال" : order.status === "cancelled" ? "لغو شده" : "در حال آماده‌سازی"}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
