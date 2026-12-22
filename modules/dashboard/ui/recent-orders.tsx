"use client";

import Link from "next/link";
import { Fragment, useId, useState } from "react";
import type { Order } from "@/modules/dashboard/model";
import { OrderTimeline, type OrderTimelineProps } from "./order-timeline";
import { styles } from "./recent-orders.styles";

const number = new Intl.NumberFormat("fa-IR");
const date = new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeZone: "UTC" });
const shortDate = new Intl.DateTimeFormat("fa-IR", { dateStyle: "short", timeZone: "UTC" });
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
  layout?: "timeline" | "table";
  getDetailsHref?: (order: Order) => string;
  getTimelineProps?: (order: Order) => OrderTimelineCardProps["timeline"];
};

export function RecentOrders({ orders, limit = 3, layout = "timeline", getDetailsHref, getTimelineProps }: RecentOrdersProps) {
  const accordionName = useId();
  const recent = orders.toSorted((a, b) => b.date.localeCompare(a.date)).slice(0, Math.max(0, limit));
  if (!recent.length) return <div className={styles.empty}><p>هنوز سفارشی ثبت نکرده‌اید.</p><Link href="/shop">مشاهده محصولات ‹</Link></div>;
  if (layout === "table") return <RecentOrdersTable orders={recent} getDetailsHref={getDetailsHref} getTimelineProps={getTimelineProps} />;
  return recent.map((order, index) => <OrderTimelineCard key={order.id} order={order} defaultExpanded={index === 0} accordionName={accordionName} detailsHref={getDetailsHref?.(order)} timeline={getTimelineProps?.(order)} />);
}

function RecentOrdersTable({ orders, getDetailsHref, getTimelineProps }: Omit<RecentOrdersProps, "limit" | "layout">) {
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const tableId = useId();

  return (
    <div className={styles.tableScroll} role="region" aria-label="فهرست سفارش‌های اخیر" tabIndex={0}>
      <table className={styles.table}>
        <caption className="sr-only">سفارش‌های اخیر</caption>
        <thead>
          <tr>
            <th scope="col">شماره سفارش</th>
            <th scope="col">تاریخ ثبت</th>
            <th scope="col">محصولات</th>
            <th scope="col">مبلغ کل</th>
            <th scope="col">وضعیت ارسال</th>
            <th scope="col">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order, index) => {
            const expanded = expandedOrder === order.id;
            const detailsId = `${tableId}-${index}`;
            const action = order.status === "shipping" || order.status === "preparing" ? "پیگیری سفارش" : "جزئیات سفارش";

            return (
              <Fragment key={order.id}>
                <tr>
                  <th scope="row"><bdi className={styles.orderNumber}>#{order.id}</bdi></th>
                  <td><time dateTime={order.date}>{shortDate.format(new Date(order.date))}</time></td>
                  <td className={styles.products}>
                    {order.items?.length ? order.items.map((item, itemIndex) => (
                      <span key={itemIndex}>
                        {item.name} ({item.weight}){item.quantity > 1 && <> × {number.format(item.quantity)}</>}
                      </span>
                    )) : "جزئیات محصول ثبت نشده"}
                  </td>
                  <td><bdi>{number.format(order.total)}</bdi> تومان</td>
                  <td><span className={styles.tableBadge} data-status={order.status}>{statusLabels[order.status]}</span></td>
                  <td>
                    <button
                      type="button"
                      className={styles.tableAction}
                      aria-expanded={expanded}
                      aria-controls={expanded ? detailsId : undefined}
                      aria-label={`${action} ${order.id}`}
                      onClick={() => setExpandedOrder(expanded ? null : order.id)}
                    >
                      {action}
                    </button>
                  </td>
                </tr>
                {expanded && (
                  <tr className={styles.details}>
                    <td id={detailsId} colSpan={6}>
                      <OrderTimeline label={`مراحل سفارش ${order.id}`} {...getTimelineProps?.(order)} status={order.status} placedAt={order.date} />
                      <Link className={styles.orderLink} href={getDetailsHref?.(order) ?? "/dashboard/orders"}>مشاهده سفارش‌ها ‹</Link>
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
