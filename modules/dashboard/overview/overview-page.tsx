"use client";

import Image from "next/image";
import Link from "next/link";
import { RecentOrders } from "@/modules/dashboard/ui/recent-orders";
import { OrderStats } from "@/modules/dashboard/ui/order-stats";
import { DashboardHeader } from "@/modules/dashboard/ui/dashboard-header";
import { DashboardContent } from "@/modules/dashboard/ui/dashboard-data";
import { HomepageOrnament } from "@/modules/site/home/homepage.divider";
import { PAYMENT_METHODS, SHIPPING_METHODS, type DashboardData } from "@/modules/dashboard/model";
import shared from "@/modules/dashboard/ui/dashboard-surface.module.css";
import styles from "./overview.module.css";

const icons = {
  bag: "M5 7h14l2 14H3L5 7Z M9 8V5a3 3 0 0 1 6 0v3",
  box: "m12 3 9 5-9 5-9-5 9-5Z M3 8v9l9 5 9-5V8 M12 13v9 M7 5.8l9 5",
  truck: "M3 5h11v12H3z M14 9h4l3 4v4h-7 M7 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4 M18 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4",
  check: "m7 12 3 3 7-7",
  user: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M3 21v-2a7 7 0 0 1 7-7h4a7 7 0 0 1 7 7v2H3",
  card: "M3 5h18v14H3z M3 10h18 M7 15h4",
  edit: "m4 16 12-12 4 4L8 20H4v-4Z M13 7l4 4",
};
function Icon({ name }: { name: keyof typeof icons }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]} /></svg>;
}

export default function DashboardPage() {
  return <DashboardContent>{(data) => <DashboardView {...data} />}</DashboardContent>;
}
function DashboardView({ profile, orders, preferences }: DashboardData) {
  const shipping = SHIPPING_METHODS.find(({ value }) => value === preferences.shipping);
  const payment = PAYMENT_METHODS.find(({ value }) => value === preferences.payment);
  return (
    <div className={`${shared.page} ${styles.page}`}>
      <DashboardHeader title={`سلام، ${profile.name}`} description="سفارش‌ها، روش ارسال و روش پرداخت را از یکجا مدیریت کنید." breadcrumb="نمای کلی" />
      <OrderStats orders={orders} />
      <nav className={styles.shortcuts} aria-label="دسترسی سریع">
        {[
          { href: "/dashboard/orders", label: "پیگیری سفارش", icon: "truck" },
          { href: "/dashboard/preferences", label: "روش‌های ارسال و پرداخت", icon: "card" },
          { href: "/shop", label: "مشاهده محصولات", icon: "bag" },
          { href: "/dashboard/profile", label: "ویرایش حساب", icon: "user" },
        ].map((item) => <Link key={item.href} href={item.href}><Icon name={item.icon as keyof typeof icons} /><span>{item.label}</span></Link>)}
      </nav>
      <div className={styles.panels}>
        <section className={styles.panel} aria-labelledby="recent-orders">
          <header className={styles.panelHeader}><Icon name="bag" /><h2 id="recent-orders" className="font-display">سفارش‌های اخیر</h2><HomepageOrnament /></header>
          <div className={styles.panelBody}>
            <RecentOrders orders={orders} limit={3} />
          </div>
        </section>
        <section className={styles.panel} aria-labelledby="checkout-settings">
          <header className={styles.panelHeader}><HomepageOrnament /><h2 id="checkout-settings" className="font-display">ارسال و پرداخت</h2><HomepageOrnament /></header>
          <div className={styles.panelBody}>
            <dl className={styles.preferences}>
              <div><span className={styles.methodIcon}><Icon name="truck" /></span><dt><strong>روش ارسال</strong><small>روش ارسال منتخب شما</small></dt><dd>{shipping?.title ?? "انتخاب نشده"}</dd></div>
              <div><span className={styles.methodIcon}><Icon name="card" /></span><dt><strong>روش پرداخت</strong><small>روش پرداخت منتخب شما</small></dt><dd>{payment?.title ?? "انتخاب نشده"}</dd></div>
            </dl>
            <Link href="/dashboard/preferences" className={styles.editMethods}><Icon name="edit" />ویرایش روش‌ها <span aria-hidden="true">‹</span></Link>
            <div className={styles.riceLandscape}>
              <Image
                src="/images/heritage/overview-rice-fields.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 440px, 90vw"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
