import { Eye, DollarSign, ShoppingCart, Percent, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { number, type ReportTotals } from "./reports.model";
import { styles } from "./reports.styles";

export function ReportStats({ totals, previous }: { totals: ReportTotals; previous: ReportTotals }) {
  const cards = [
    { key: "views", label: "بازدید از محصولات", unit: "بازدید", Icon: Eye, tone: "bg-[#f0dfc8] text-[#9a6e4b]" },
    { key: "net", label: "درآمد خالص", unit: "تومان", Icon: DollarSign, tone: "bg-[#e1e9d2] text-[#58764a]" },
    { key: "orders", label: "تعداد سفارش‌ها", unit: "سفارش", Icon: ShoppingCart, tone: "bg-[#f1dfca] text-[#a97d50]" },
    { key: "sales", label: "کل فروش", unit: "تومان", Icon: Percent, tone: "bg-[#e1e9d2] text-[#58764a]" },
  ] as const;
  return (
    <dl className={styles.stats} aria-label="آمار عملکرد فروشنده">
      {cards.map(({ key, label, unit, Icon, tone }) => {
        const change = previous[key] ? Math.round((totals[key] - previous[key]) * 100 / previous[key]) : null;
        const Trend = change === null || change === 0 ? Minus : change > 0 ? TrendingUp : TrendingDown;
        return (
          <div className={styles.stat} key={key}>
            <dt className="flex items-center gap-2 text-xs font-semibold">
              <span className={`grid size-7 shrink-0 place-items-center rounded-md ${tone}`}><Icon size={16} strokeWidth={1.7} aria-hidden="true" /></span>{label}
            </dt>
            <dd className="text-sm leading-6 font-extrabold wrap-anywhere sm:text-lg"><bdi>{number.format(totals[key])}</bdi> <span className="text-[0.8em]">{unit}</span></dd>
            <dd className="flex flex-wrap items-center gap-1 text-[10px] text-[#756751]">
              <span className={`inline-flex items-center gap-0.5 font-semibold ${change !== null && change < 0 ? "text-[#a55a45]" : "text-[#557445]"}`}>
                <Trend size={12} aria-hidden="true" />{change === null ? "—" : change === 0 ? "۰٪" : <bdi>{change > 0 ? "+" : "−"}{number.format(Math.abs(change))}٪</bdi>}
              </span> نسبت به دوره قبل
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
