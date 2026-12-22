import { HASAN_SABAH_RICE } from "@/modules/shop/shop.data";

export const periods = [
  { value: "30", label: "۳۰ روز گذشته" },
  { value: "7", label: "۷ روز گذشته" },
  { value: "year", label: "امسال" },
] as const;
export type ReportPeriod = (typeof periods)[number]["value"];

export const number = new Intl.NumberFormat("fa-IR");
const compact = new Intl.NumberFormat("fa-IR", { notation: "compact", maximumFractionDigits: 1 });
export const compactNumber = (value: number) => compact.format(value);
export const money = (value: number) => `${number.format(value)} تومان`;

const dateFormatter = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  year: "numeric", month: "2-digit", day: "2-digit", timeZone: "UTC",
});
const dayFormatter = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  month: "short", day: "numeric", timeZone: "UTC",
});
const monthFormatter = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { month: "long", timeZone: "UTC" });
const yearFormatter = new Intl.DateTimeFormat("en-US-u-ca-persian", { year: "numeric", timeZone: "UTC" });
export const reportDate = (date: string) => dateFormatter.format(new Date(date));

export type SaleStatus = "delivered" | "shipping" | "preparing" | "cancelled";
export type SaleTransaction = {
  id: string;
  productName: string;
  date: string;
  quantity: number;
  total: number;
  net: number;
  status: SaleStatus;
};
type Day = { date: string; views: number; transactions: SaleTransaction[] };
export type ReportTotals = { views: number; net: number; orders: number; sales: number };
export type ChartPoint = { label: string; sales: number; orders: number };
export type ReportData = {
  totals: ReportTotals;
  previous: ReportTotals;
  chart: ChartPoint[];
  transactions: SaleTransaction[];
  unitsSold: number;
};

export const saleStatusLabels: Record<SaleStatus, string> = {
  delivered: "تکمیل شده", shipping: "در حال ارسال", preparing: "در حال پردازش", cancelled: "لغو شده",
};

const dayMs = 86_400_000;
// Deterministic, fictional development data. Never use as real sales or prices.
const demoEnd = Date.UTC(2026, 11, 22);
const demoDays = Array.from({ length: 730 }, (_, index): Day => {
  const age = 729 - index;
  const date = new Date(demoEnd - age * dayMs).toISOString().slice(0, 10);
  const recent = age < 30;
  const count = 2 + ((index * 19 + index % 7 * 5) % 7) + (recent ? 1 : 0);
  const transactions = Array.from({ length: count }, (_, orderIndex): SaleTransaction => {
    const seed = index * 13 + orderIndex * 7;
    const quantity = seed % 9 === 0 ? 3 : seed % 3 === 0 ? 2 : 1;
    const total = quantity * 2_450_000;
    const status: SaleStatus = seed % 17 === 0 ? "cancelled" : age < 3 && seed % 3 === 0 ? "shipping" : age === 0 && seed % 4 === 0 ? "preparing" : "delivered";
    return {
      id: String(10000 + index * 10 + orderIndex),
      productName: HASAN_SABAH_RICE.name,
      date, quantity, total,
      net: status === "cancelled" ? 0 : Math.round(total * 0.78),
      status,
    };
  });
  return { date, views: 180 + (index * 73 % 420) + (recent ? 100 : 0), transactions };
});

function summarize(days: readonly Day[]): ReportTotals {
  const totals: ReportTotals = { views: 0, net: 0, orders: 0, sales: 0 };
  for (const day of days) {
    totals.views += day.views;
    totals.orders += day.transactions.length;
    for (const transaction of day.transactions) {
      if (transaction.status === "cancelled") continue;
      totals.sales += transaction.total;
      totals.net += transaction.net;
    }
  }
  return totals;
}

export function getDemoReport(period: ReportPeriod): ReportData {
  const currentYear = yearFormatter.format(new Date(demoEnd));
  const dayCount = period === "year"
    ? demoDays.filter((day) => yearFormatter.format(new Date(day.date)) === currentYear).length
    : Number(period);
  const current = demoDays.slice(-dayCount);
  const previous = demoDays.slice(-dayCount * 2, -dayCount);
  const transactions = current.flatMap((day) => day.transactions).toReversed();
  const grouped = new Map<string, ChartPoint>();
  for (const day of current) {
    const label = period === "year" ? monthFormatter.format(new Date(day.date)) : dayFormatter.format(new Date(day.date));
    const total = summarize([day]);
    const point = grouped.get(label) ?? { label, sales: 0, orders: 0 };
    point.sales += total.sales;
    point.orders += total.orders;
    grouped.set(label, point);
  }
  return {
    totals: summarize(current),
    previous: summarize(previous),
    chart: [...grouped.values()],
    transactions,
    unitsSold: transactions.reduce((sum, item) => item.status === "cancelled" ? sum : sum + item.quantity, 0),
  };
}
