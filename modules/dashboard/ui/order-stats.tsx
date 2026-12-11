import type { Order } from "@/modules/dashboard/model";
import styles from "./order-stats.module.css";

const number = new Intl.NumberFormat("fa-IR");
const cards = [
  { status: "all", label: "کل سفارش‌ها", path: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z" },
  { status: "preparing", label: "در حال آماده‌سازی", path: "m12 3 9 5-9 5-9-5 9-5Z M3 8v9l9 5 9-5V8 M12 13v9 M7 5.8l9 5" },
  { status: "shipping", label: "در حال ارسال", path: "M3 5h11v12H3z M14 9h4l3 4v4h-7 M7 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4 M18 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4" },
  { status: "delivered", label: "تحویل شده", path: "M9 12l2 2 5-5 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0" },
] as const;

export function OrderStats({ orders }: { orders: Order[] }) {
  return <dl className={styles.stats}>{cards.map((card) => (
    <div key={card.status} className={styles.stat} data-active={card.status === "all"}>
      <span className={styles.medallion}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={card.path} /></svg></span>
      <div><dt>{card.label}</dt><dd>{number.format(orders.filter((order) => card.status === "all" || order.status === card.status).length)}</dd></div>
    </div>
  ))}</dl>;
}
