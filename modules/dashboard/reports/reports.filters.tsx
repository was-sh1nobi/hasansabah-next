import { CalendarDays } from "lucide-react";
import { periods, type ReportPeriod } from "./reports.model";
import { styles } from "./reports.styles";

export function ReportFilters({ period, onChange }: { period: ReportPeriod; onChange: (period: ReportPeriod) => void }) {
  return (
    <div className={styles.toolbar}>
      <div role="group" aria-label="بازه زمانی گزارش" className={styles.periodGroup}>
        {periods.map(({ value, label }) => (
          <button type="button" className={styles.period} aria-pressed={period === value} onClick={() => onChange(value)} key={value}>
            {value === "30" && <CalendarDays size={14} aria-hidden="true" />}{label}
          </button>
        ))}
      </div>
      <select aria-label="انتخاب بازه زمانی" className={styles.select} value={period} onChange={(event) => onChange(event.target.value as ReportPeriod)}>
        {periods.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
      </select>
    </div>
  );
}
