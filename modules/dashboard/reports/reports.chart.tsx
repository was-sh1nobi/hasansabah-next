"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { TooltipContentProps } from "recharts";
import { compactNumber, money, number, type ChartPoint } from "./reports.model";
import { styles } from "./reports.styles";

function ReportTooltip({ active, payload, label }: TooltipContentProps) {
  if (!active || !payload?.length) return null;
  return (
    <div dir="rtl" className="grid gap-1.5 rounded-lg border border-[#c6a674] bg-[#fff5e3] p-3 text-xs shadow-md">
      <p className="font-bold">{label}</p>
      {payload.map((point) => (
        <p key={String(point.dataKey)} className="flex justify-between gap-3">
          <span>{point.name}</span>
          <strong>{typeof point.value === "number" ? point.dataKey === "sales" ? money(point.value) : number.format(point.value) : "—"}</strong>
        </p>
      ))}
    </div>
  );
}

export function ReportChart({ data, label }: { data: ChartPoint[]; label: string }) {
  return (
    <section className={styles.panel} aria-labelledby="seller-chart-title">
      <h2 className={styles.heading} id="seller-chart-title">روند فروش و سفارش‌ها ({label})</h2>
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#756751]">
        <span>تعداد سفارش‌ها</span><span>فروش (تومان)</span>
      </div>
      <div dir="ltr" className="h-52 min-w-0">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <AreaChart data={data} margin={{ top: 5, right: 0, left: 0, bottom: 1 }} accessibilityLayer>
            <defs>
              <linearGradient id="sales-area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#648054" stopOpacity={0.37} />
                <stop offset="100%" stopColor="#648054" stopOpacity={0.035} />
              </linearGradient>
              <linearGradient id="orders-area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#b99b51" stopOpacity={0.23} />
                <stop offset="100%" stopColor="#b99b51" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#d7bd94" strokeOpacity={0.55} strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey="label" tick={{ fontSize: 10, fill: "#756751" }} tickLine={false} axisLine={{ stroke: "#d7bd94" }} minTickGap={23} />
            <YAxis yAxisId="money" width={54} tickFormatter={compactNumber} tick={{ fontSize: 10, fill: "#756751" }} tickLine={false} axisLine={false} domain={[0, "auto"]} />
            <YAxis yAxisId="count" orientation="right" width={27} allowDecimals={false} tickFormatter={(value) => number.format(value)} tick={{ fontSize: 10, fill: "#756751" }} axisLine={false} tickLine={false} domain={[0, "auto"]} />
            <Tooltip content={ReportTooltip} cursor={{ stroke: "#b69b6b", strokeDasharray: "4 4" }} />
            <Area yAxisId="money" type="monotone" dataKey="sales" name="کل فروش" stroke="#546d42" strokeWidth={2} fill="url(#sales-area)" isAnimationActive={false} />
            <Area yAxisId="count" type="monotone" dataKey="orders" name="سفارش‌ها" stroke="#b69956" strokeWidth={1.8} fill="url(#orders-area)" isAnimationActive={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap justify-center gap-4 text-xs text-[#655942]">
        <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-[#546d42]" />کل فروش</span>
        <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-[#b69956]" />سفارش‌ها</span>
      </div>
    </section>
  );
}
