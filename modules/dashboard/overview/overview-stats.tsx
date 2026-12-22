import type { DashboardData } from "@/modules/dashboard/model";
import { styles } from "./overview-stats.styles";

const number = new Intl.NumberFormat("fa-IR");

type OverviewStatsProps = Pick<DashboardData, "orders" | "loyaltyPoints" | "walletCredit">;

export function OverviewStats({ orders, loyaltyPoints, walletCredit }: OverviewStatsProps) {
  const activeOrders = orders.filter(({ status }) => status === "preparing" || status === "shipping").length;
  const totalPurchases = orders.reduce((total, order) => order.status === "cancelled" ? total : total + order.total, 0);

  const cards = [
    { label: "سفارش‌های فعال", value: activeOrders, unit: "سفارش", icon: "M9 5H6v16h12V5h-3 M9 3h6v4H9z M9 11h6 M9 15h6" },
    { label: "کل خریدهای شما", value: totalPurchases, unit: "تومان", icon: "M2 3h3l3 13h11l3-9H6 M10 21h.01 M18 21h.01" },
    { label: "امتیاز وفاداری", value: loyaltyPoints, unit: "امتیاز", icon: "M12 3a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z M9 14l-2 7 5-2 5 2-2-7 M12 7l.7 1.4 1.6.2-1.1 1.1.3 1.6-1.5-.8-1.4.8.3-1.6-1.2-1.1 1.6-.2Z" },
    { label: "کیف پول (اعتبار)", value: walletCredit, unit: "تومان", icon: "M20 8V5H6a3 3 0 0 0 0 6h15v9H6a3 3 0 0 1-3-3V8 M21 13h-5a2 2 0 0 0 0 4h5 M16 15h.01" },
  ];

  return (
    <div className={styles.container}>
      <dl className={styles.stats}>
        {cards.map(({ label, value, unit, icon }) => (
          <div className={styles.card} key={label}>
            <dt>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d={icon} />
              </svg>
              {label}
            </dt>
            <dd>
              {value == null ? (
                <><span aria-hidden="true">—</span><span className="sr-only">در دسترس نیست</span></>
              ) : (
                <><bdi>{number.format(value)}</bdi> {unit}</>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
