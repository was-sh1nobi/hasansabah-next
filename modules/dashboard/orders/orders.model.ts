import type { Order } from "@/modules/dashboard/model";
import { HASAN_SABAH_RICE, SHOP_PRODUCTS } from "@/modules/shop/shop.data";

export const number = new Intl.NumberFormat("fa-IR");
export const date = new Intl.DateTimeFormat("fa-IR", { dateStyle: "short", timeZone: "UTC" });
export const pageSize = 5;

export function orderHref(id: string, mode: "details" | "tracking" | "invoice" = "details") {
  const base = `/dashboard/orders/${encodeURIComponent(id)}`;
  return mode === "invoice" ? `${base}/invoice` : mode === "tracking" ? `${base}#tracking` : base;
}

export function findOrderProduct(item: NonNullable<Order["items"]>[number]) {
  return SHOP_PRODUCTS.find((product) => item.productId ? product.id === item.productId : product.name === item.name);
}

export const statuses = [
  { value: "all", label: "همه سفارش‌ها" },
  { value: "shipping", label: "در حال ارسال" },
  { value: "preparing", label: "در حال پردازش" },
  { value: "delivered", label: "تحویل شده" },
  { value: "cancelled", label: "لغو شده" },
] as const;

export type OrderFilter = (typeof statuses)[number]["value"];
export type OrderCounts = Record<OrderFilter, number>;

export const statusLabel = (status: Order["status"]) =>
  statuses.find((item) => item.value === status)?.label ?? status;

export function countOrders(orders: readonly Order[]): OrderCounts {
  const counts: OrderCounts = { all: orders.length, shipping: 0, preparing: 0, delivered: 0, cancelled: 0 };
  for (const order of orders) counts[order.status]++;
  return counts;
}

export function normalizeSearch(value: string) {
  return value.trim().toLocaleLowerCase("fa-IR")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/\u200c/g, " ").replace(/\s+/g, " ");
}

export function filterOrders(orders: readonly Order[], status: OrderFilter, query: string, period: string, now: number) {
  const term = normalizeSearch(query);
  return orders.filter((order) =>
    (status === "all" || order.status === status) &&
    (period === "all" || new Date(order.date).getTime() >= now - Number(period) * 86_400_000) &&
    (!term || normalizeSearch(`#${order.id} ${order.items?.map((item) => item.name).join(" ") ?? ""}`).includes(term)),
  ).toSorted((a, b) => b.date.localeCompare(a.date));
}

// Supplement the shared development preview only on the orders page.
const previewItem = { productId: HASAN_SABAH_RICE.id, name: HASAN_SABAH_RICE.name, weight: "۱۰ کیلویی" };
export const additionalPreviewOrders: Order[] = [
  { id: "10412", date: "2026-11-10", status: "delivered", total: 7_350_000, items: [{ ...previewItem, quantity: 3 }] },
  { id: "10322", date: "2026-11-05", status: "cancelled", total: 2_450_000, items: [{ ...previewItem, quantity: 1 }] },
  { id: "10301", date: "2026-11-01", status: "preparing", total: 2_450_000, items: [{ ...previewItem, quantity: 1 }] },
  ...Array.from({ length: 6 }, (_, index): Order => ({
    id: String(10290 - index * 10),
    date: `2026-10-${String(28 - index * 4).padStart(2, "0")}`,
    status: "delivered",
    total: 2_450_000,
    items: [{ ...previewItem, quantity: 1 }],
  })),
];
