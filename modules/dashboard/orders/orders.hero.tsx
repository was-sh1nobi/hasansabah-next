import { Box, Truck, CircleCheck, Undo2 } from "lucide-react";
import { number, type OrderCounts } from "./orders.model";
import { styles } from "./orders.styles";

export default function OrdersHero({ counts }: { counts: OrderCounts }) {
  const cards = [
    { label: "کل سفارش‌ها", value: counts.all, Icon: Box },
    { label: "در حال پردازش و ارسال", value: counts.preparing + counts.shipping, Icon: Truck },
    { label: "تحویل داده شده", value: counts.delivered, Icon: CircleCheck },
    { label: "لغو شده / مرجوعی", value: counts.cancelled, Icon: Undo2 },
  ];

  return (
    <dl className={styles.stats} aria-label="آمار سفارش‌ها">
      {cards.map(({ label, value, Icon }) => (
        <div key={label} className={styles.stat}>
          <dt className="flex items-center gap-1.5 text-xs leading-5 text-[#66573d]">
            <Icon aria-hidden="true" size={15} strokeWidth={1.6} />
            {label}
          </dt>
          <dd className="mt-1 text-xl leading-tight font-extrabold text-[#30281a]">
            {number.format(value)} سفارش
          </dd>
        </div>
      ))}
    </dl>
  );
}
