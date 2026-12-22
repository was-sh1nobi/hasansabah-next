import { Search } from "lucide-react";
import { number, statuses, type OrderCounts, type OrderFilter } from "./orders.model";
import { styles } from "./orders.styles";

type Props = {
  counts: OrderCounts;
  status: OrderFilter;
  query: string;
  period: string;
  onStatusChange: (status: OrderFilter) => void;
  onQueryChange: (query: string) => void;
  onPeriodChange: (period: string) => void;
};

export function OrdersFilters({ counts, status, query, period, onStatusChange, onQueryChange, onPeriodChange }: Props) {
  return (
    <section className={styles.filters} aria-label="فیلتر سفارش‌ها">
      <div className={styles.tabs} role="group" aria-label="وضعیت سفارش">
        {statuses.map(({ value, label }) => (
          <button key={value} type="button" className={styles.tab} aria-pressed={status === value} onClick={() => onStatusChange(value)}>
            {label} ({number.format(counts[value])})
          </button>
        ))}
      </div>
      <div className={styles.controls}>
        <label className={styles.search}>
          <Search size={15} strokeWidth={1.6} className="shrink-0 text-[#847455]" aria-hidden="true" />
          <input type="search" className="w-full min-w-0 bg-transparent outline-none placeholder:text-[#897b61]" aria-label="جستجوی شماره سفارش یا محصول" placeholder="جستجوی شماره سفارش یا محصول..." value={query} onChange={(event) => onQueryChange(event.target.value)} />
        </label>
        <div className="flex flex-wrap items-center gap-2.5">
          <select className={styles.select} aria-label="فیلتر تاریخ" value={period} onChange={(event) => onPeriodChange(event.target.value)}>
            <option value="all">فیلتر تاریخ</option>
            <option value="30">۳۰ روز گذشته</option>
            <option value="90">۳ ماه گذشته</option>
            <option value="365">یک سال گذشته</option>
          </select>
          <select className={styles.select} aria-label="وضعیت سفارش" value={status} onChange={(event) => onStatusChange(event.target.value as OrderFilter)}>
            {statuses.map(({ value, label }) => <option key={value} value={value}>{value === "all" ? "وضعیت سفارش" : label}</option>)}
          </select>
        </div>
      </div>
    </section>
  );
}
