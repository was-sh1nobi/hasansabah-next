"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { Order } from "@/modules/dashboard/model";
import { OrderTimeline, type OrderTimelineProps } from "./order-timeline";
import styles from "./recent-orders.module.css";

const number = new Intl.NumberFormat("fa-IR");
const date = new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeZone: "UTC" });
const statusLabels: Record<Order["status"], string> = {
  preparing: "در حال آماده‌سازی", shipping: "در حال ارسال", delivered: "تحویل شده", cancelled: "لغو شده",
};

export type OrderTimelineCardProps = {
  order: Order;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  accordionName?: string;
  detailsHref?: string;
  timeline?: Omit<OrderTimelineProps, "status" | "placedAt">;
};

export function OrderTimelineCard({ order, expanded, defaultExpanded = false, onExpandedChange, accordionName, detailsHref = "/dashboard/orders", timeline }: OrderTimelineCardProps) {
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  return (
    <details className={styles.order} name={accordionName} open={expanded ?? internalExpanded} onToggle={(event) => {
      const next = event.currentTarget.open;
      if (expanded === undefined) setInternalExpanded(next);
      onExpandedChange?.(next);
    }}>
      <summary>
        <span className={styles.orderIdentity}><strong>سفارش <bdi>{order.id}</bdi></strong><time dateTime={order.date}>{date.format(new Date(order.date))}</time></span>
        <span className={styles.amount}>{number.format(order.total)} <small>تومان</small></span>
        <span className={styles.badge} data-status={order.status}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={order.status === "shipping" ? "M3 5h11v12H3z M14 9h4l3 4v4h-7 M7 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4 M18 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4" : order.status === "delivered" ? "m7 12 3 3 7-7" : order.status === "cancelled" ? "m6 6 12 12 M18 6 6 18" : "m12 3 9 5-9 5-9-5 9-5Z M3 8v9l9 5 9-5V8 M12 13v9"} /></svg>{statusLabels[order.status]}</span>
        <span className={styles.chevron} aria-hidden="true">⌄</span>
      </summary>
      <OrderTimeline {...timeline} status={order.status} placedAt={order.date} label={timeline?.label ?? `مراحل سفارش ${order.id}`} />
      <Link className={styles.orderLink} href={detailsHref}>مشاهده سفارش‌ها ‹</Link>
    </details>
  );
}

export type RecentOrdersProps = {
  orders: readonly Order[];
  limit?: number;
  getDetailsHref?: (order: Order) => string;
  getTimelineProps?: (order: Order) => OrderTimelineCardProps["timeline"];
};

export function RecentOrders({ orders, limit = 3, getDetailsHref, getTimelineProps }: RecentOrdersProps) {
  const accordionName = useId();
  const recent = orders.toSorted((a, b) => b.date.localeCompare(a.date)).slice(0, Math.max(0, limit));
  if (!recent.length) return <div className={styles.empty}><p>هنوز سفارشی ثبت نکرده‌اید.</p><Link href="/shop">مشاهده محصولات ‹</Link></div>;
  return recent.map((order, index) => <OrderTimelineCard key={order.id} order={order} defaultExpanded={index === 0} accordionName={accordionName} detailsHref={getDetailsHref?.(order)} timeline={getTimelineProps?.(order)} />);
}
