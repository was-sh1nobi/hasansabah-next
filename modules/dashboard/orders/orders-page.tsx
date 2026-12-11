"use client";

import Image from "next/image";
import Link from "next/link";
import { OrderStats } from "@/modules/dashboard/ui/order-stats";
import { DashboardHeader } from "@/modules/dashboard/ui/dashboard-header";
import { useState } from "react";
import { DashboardContent } from "@/modules/dashboard/ui/dashboard-data";
import { HomepageOrnament } from "@/modules/site/home/homepage.divider";
import { SHIPPING_METHODS, type DashboardData, type Order } from "@/modules/dashboard/model";
import shared from "@/modules/dashboard/ui/dashboard-surface.module.css";
import styles from "./orders.module.css";

const number = new Intl.NumberFormat("fa-IR");
const date = new Intl.DateTimeFormat("fa-IR", { dateStyle: "short", timeZone: "UTC" });
const statuses = [
  { value: "all", label: "همه سفارش‌ها", icon: "grid" },
  { value: "preparing", label: "در حال پردازش", icon: "box" },
  { value: "shipping", label: "در حال ارسال", icon: "truck" },
  { value: "delivered", label: "تحویل شده", icon: "check" },
  { value: "cancelled", label: "لغو شده", icon: "cancel" },
] as const;
const paths = {
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  box: "m12 3 9 5-9 5-9-5 9-5Z M3 8v9l9 5 9-5V8 M12 13v9 M7 5.8l9 5",
  truck: "M3 5h11v12H3z M14 9h4l3 4v4h-7 M7 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4 M18 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4",
  check: "M9 12l2 2 5-5 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
  cancel: "m8 8 8 8 M16 8l-8 8 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0 M15 15l6 6",
};
function Icon({ name }: { name: keyof typeof paths }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}
function Shipping({ order }: { order: Order }) {
  return <span className={styles.carrier} data-carrier={order.shipping}>{SHIPPING_METHODS.find((method) => method.value === order.shipping)?.title ?? "ثبت نشده"}</span>;
}

export default function OrdersPage() {
  return <DashboardContent>{(data) => <OrdersView {...data} />}</DashboardContent>;
}

function OrdersView({ orders }: DashboardData) {
  const [status, setStatus] = useState("all");
  const [query, setQuery] = useState("");
  const [shipping, setShipping] = useState("all");
  const [period, setPeriod] = useState("all");
  const [page, setPage] = useState(1);
  const [opened, setOpened] = useState<string | null>(null);
  const [now] = useState(() => Date.now());
  function update(action: () => void) { action(); setPage(1); setOpened(null); }
  const normalized = query.trim().toLocaleLowerCase("fa-IR").replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)));
  const filtered = orders.filter((order) =>
    (status === "all" || order.status === status) &&
    (shipping === "all" || order.shipping === shipping) &&
    (period === "all" || new Date(order.date).getTime() >= now - Number(period) * 86400000) &&
    (!normalized || `${order.id} ${order.items?.map((item) => item.name).join(" ") ?? ""}`.toLocaleLowerCase("fa-IR").includes(normalized)),
  ).toSorted((a, b) => b.date.localeCompare(a.date));
  const pages = Math.max(1, Math.ceil(filtered.length / 4));
  const currentPage = Math.min(page, pages);
  const visible = filtered.slice((currentPage - 1) * 4, currentPage * 4);

  return (
    <div className={shared.page}>
      <DashboardHeader title="سفارش‌های من" description="مشاهده، پیگیری و مدیریت سفارش‌های ثبت شده" breadcrumb="سفارش‌ها" />
      <OrderStats orders={orders} />
      <div aria-hidden="true" className={styles.divider}><span /><HomepageOrnament /><span /></div>

      <section aria-label="فهرست سفارش‌ها" className={`${shared.frame} ${styles.panel}`}>
        <div className={styles.filters}>
          <label><span className="sr-only">بازه زمانی</span><select value={period} onChange={(event) => update(() => setPeriod(event.target.value))}><option value="all">همه بازه‌های زمانی</option><option value="30">۳۰ روز گذشته</option><option value="90">۳ ماه گذشته</option><option value="365">یک سال گذشته</option></select></label>
          <label><span className="sr-only">وضعیت سفارش</span><select value={status} onChange={(event) => update(() => setStatus(event.target.value))}>{statuses.map((item) => <option key={item.value} value={item.value}>{item.value === "all" ? "همه وضعیت‌ها" : item.label}</option>)}</select></label>
          <label><span className="sr-only">روش ارسال</span><select value={shipping} onChange={(event) => update(() => setShipping(event.target.value))}><option value="all">همه روش‌های ارسال</option>{SHIPPING_METHODS.map((method) => <option key={method.value} value={method.value}>{method.title}</option>)}</select></label>
          <label className={styles.search}><span className="sr-only">جستجو در سفارش‌ها</span><input type="search" placeholder="جستجو در سفارش‌ها…" value={query} onChange={(event) => update(() => setQuery(event.target.value))} /><Icon name="search" /></label>
        </div>
        <div className={styles.tabs} aria-label="فیلتر وضعیت سفارش">
          {statuses.map((item) => <button key={item.value} type="button" aria-pressed={status === item.value} onClick={() => update(() => setStatus(item.value))}><Icon name={item.icon} /><span>{item.label}</span><small>{number.format(orders.filter((order) => item.value === "all" || order.status === item.value).length)}</small></button>)}
        </div>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <caption className="sr-only">سفارش‌های ثبت شده</caption>
            <thead><tr>{["کد سفارش", "محصولات", "مبلغ کل", "روش ارسال", "وضعیت سفارش", "تاریخ ثبت", "عملیات"].map((label) => <th key={label} scope="col">{label}</th>)}</tr></thead>
            <tbody>{visible.map((order) => {
              const state = statuses.find((item) => item.value === order.status)!;
              return <tr key={order.id}><td><bdi className={styles.code}>#{order.id}</bdi></td><td><div className={styles.product}><span className={styles.productArtwork}><Image src="/images/heritage/order-rice.webp" alt="" fill sizes="42px" /></span><span><strong>{order.items?.[0]?.name ?? "محصولات سفارش"}</strong><small>{order.items?.map((item) => `${item.weight} × ${number.format(item.quantity)}`).join("، ") ?? "جزئیات محصول ثبت نشده"}</small></span></div></td><td className={styles.amount}>{number.format(order.total)} <small>تومان</small></td><td><Shipping order={order} /></td><td><span className={styles.badge} data-status={order.status}><Icon name={state.icon} />{state.label}</span></td><td><time dateTime={order.date}>{date.format(new Date(order.date))}</time></td><td><button className={styles.detailsButton} aria-expanded={opened === order.id} aria-controls="order-details" onClick={() => setOpened(opened === order.id ? null : order.id)}>جزئیات ‹</button></td></tr>;
            })}</tbody>
          </table>
        </div>
        {!visible.length && <div role="status" className={styles.empty}><Icon name="box" /><p>{orders.length ? "سفارشی با این فیلترها پیدا نشد." : "هنوز سفارشی برای این حساب ثبت نشده است."}</p>{orders.length ? <button onClick={() => update(() => { setStatus("all"); setShipping("all"); setPeriod("all"); setQuery(""); })}>پاک کردن فیلترها</button> : <Link href="/shop">مشاهده محصولات</Link>}</div>}
        {visible.filter((order) => order.id === opened).map((order) => <section key={order.id} id="order-details" className={styles.details} aria-label={`جزئیات سفارش ${order.id}`}><h2 className="font-bold">جزئیات سفارش <bdi>{order.id}</bdi></h2><p>{statuses.find((item) => item.value === order.status)?.label} · <Shipping order={order} /></p>{order.items?.map((item, index) => <p key={index}>{item.name} — {item.weight} × {number.format(item.quantity)}</p>)}<p>مبلغ کل: {number.format(order.total)} تومان</p><button className="underline" onClick={() => setOpened(null)}>بستن جزئیات</button></section>)}
      </section>
      <footer className={styles.footer}>
        <p role="status">{filtered.length ? `نمایش ${number.format((currentPage - 1) * 4 + 1)} تا ${number.format(Math.min(currentPage * 4, filtered.length))} از ${number.format(filtered.length)} سفارش` : "۰ سفارش"}</p>
        <nav aria-label="صفحه‌بندی سفارش‌ها"><button aria-label="صفحه قبل" disabled={currentPage === 1} onClick={() => { setPage(currentPage - 1); setOpened(null); }}>‹</button><span>صفحه {number.format(currentPage)} از {number.format(pages)}</span><button aria-label="صفحه بعد" disabled={currentPage === pages} onClick={() => { setPage(currentPage + 1); setOpened(null); }}>›</button></nav>
      </footer>
    </div>
  );
}
