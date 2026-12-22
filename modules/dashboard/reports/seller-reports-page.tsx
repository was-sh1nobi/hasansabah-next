"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { useSellerReportsAccess } from "./use-seller-reports-access";
import { dashboardPreview } from "@/modules/dashboard/dashboard-preview";
import { getDemoReport, periods, type ReportPeriod } from "./reports.model";
import { ReportFilters } from "./reports.filters";
import { ReportStats } from "./reports.stats";
import { ReportChart } from "./reports.chart";
import { ReportProducts } from "./reports.products";
import { ReportTransactions } from "./reports.transactions";
import { styles } from "./reports.styles";

export default function SellerReportsPage() {
  const allowed = useSellerReportsAccess();
  if (!allowed) return (
    <section className={styles.panel}>
      <div className="grid justify-items-center gap-3 py-8 text-center">
        <LockKeyhole className="size-9 text-[#9f8961]" strokeWidth={1.5} aria-hidden="true" />
        <h2 className={styles.heading}>دسترسی محدود</h2>
        <p className="text-sm text-[#756751]">مشاهده آمار و گزارش‌های فروشنده فقط برای مدیران فعال است.</p>
        <Link href="/dashboard" className={styles.select}>بازگشت به نمای کلی</Link>
      </div>
    </section>
  );
  // Seller data must come from an authorized backend, not customer orders.
  if (!dashboardPreview) return (
    <section className={styles.panel}>
      <h2 className={styles.heading}>گزارش‌های فروشنده</h2>
      <p className="text-sm text-[#756751]">سرویس گزارش‌های فروشنده هنوز فعال نشده است.</p>
    </section>
  );
  return <SellerReportPreview />;
}

function SellerReportPreview() {
  const [period, setPeriod] = useState<ReportPeriod>("30");
  const report = useMemo(() => getDemoReport(period), [period]);
  const label = periods.find((item) => item.value === period)?.label ?? "";
  return (
    <div className={styles.page}>
      <ReportFilters period={period} onChange={setPeriod} />
      <p className="-mt-2 text-[11px] text-[#756751]">داده‌های نمونه برای پیش‌نمایش توسعه</p>
      <ReportStats totals={report.totals} previous={report.previous} />
      <div className={styles.middle}>
        <ReportProducts unitsSold={report.unitsSold} />
        <ReportChart data={report.chart} label={label} />
      </div>
      <ReportTransactions key={period} transactions={report.transactions} />
    </div>
  );
}
