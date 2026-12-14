"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useSyncExternalStore } from "react";

import { useUser } from "@/modules/account/ui/user-provider";
import { useCart } from "@/modules/cart/store";
import { dashboardQuery } from "@/modules/dashboard/api/dashboard-query";
import { dashboardPreview } from "@/modules/dashboard/dashboard-preview";
import { ShopIcon } from "@/modules/shop/shop.icons";
import styles from "./dashboard-top-bar.module.css";

const cartHref = "/dashboard/cart";
const destinations = [
  { title: "نمای کلی پیشخوان", href: "/dashboard" },
  { title: "سفارش‌های من", href: "/dashboard/orders" },
  { title: "سبد خرید", href: cartHref },
  { title: "ارسال و پرداخت", href: "/dashboard/preferences" },
  { title: "اطلاعات حساب", href: "/dashboard/profile" },
];

const dateFormat = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  dateStyle: "full",
  timeZone: "Asia/Tehran",
});
const numberFormat = new Intl.NumberFormat("fa-IR");

function subscribeToDate(onChange: () => void) {
  const timer = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(timer);
}

function getLocalDate() {
  return dateFormat.format(new Date());
}

function normalizeSearch(value: string) {
  return value.trim().replace(/‌/g, " ").replace(/ي/g, "ی").replace(/ك/g, "ک");
}

function DashboardSearch({ canAccessDashboard }: { canAccessDashboard: boolean }) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const term = normalizeSearch(query);
  const matches = term ? destinations.filter(({ title, href }) =>
    (canAccessDashboard || href === cartHref) && normalizeSearch(title).includes(term),
  ) : [];

  return (
    <form className={styles.search} role="search" aria-label="جست‌وجو در داشبورد" onSubmit={(event) => {
      event.preventDefault();
      const firstMatch = matches[0];
      if (firstMatch) {
        setQuery("");
        router.push(firstMatch.href);
      }
    }}>
      <button type="submit" className={styles.searchButton} aria-label="جست‌وجو">
        <ShopIcon name="search" />
      </button>
      <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="جست‌وجوی بخش‌های داشبورد" placeholder="جست‌وجو" />
      {term && (
        <div className={styles.results}>
          {matches.length ? (
            <ul>{matches.map(({ title, href }) => (
              <li key={href}><Link href={href} onClick={() => setQuery("")}>{title}</Link></li>
            ))}</ul>
          ) : <p role="status">بخشی پیدا نشد.</p>}
        </div>
      )}
    </form>
  );
}

export function DashboardTopBar() {
  const { status, user } = useUser();
  const signedIn = status === "authenticated";
  const sessionName = user?.name?.trim();
  const { data } = useQuery({ ...dashboardQuery, enabled: signedIn && !sessionName });
  const name = signedIn ? sessionName || data?.profile?.name?.trim() : dashboardPreview ? "کاربر آزمایشی" : undefined;
  const date = useSyncExternalStore(subscribeToDate, getLocalDate, () => "");
  const cart = useCart();
  const count = Object.values(cart).reduce((total, quantity) => total + quantity, 0);

  return (
    <header className={styles.topBar}>
      <div className={styles.greeting}>
        <p>{name ? `سلام ${name} عزیز، خوش آمدید` : "سلام، خوش آمدید"}</p>
        <span className={styles.date}>{date}</span>
      </div>
      <div className={styles.tools}>
        <DashboardSearch canAccessDashboard={signedIn || dashboardPreview} />
        <details className={styles.notifications}>
          <summary className={styles.iconControl} aria-label="اعلان‌ها">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9 M10 21h4" />
            </svg>
          </summary>
          <p className={styles.notice}>اعلان‌های پنل هنوز فعال نیستند.</p>
        </details>
        <Link className={styles.iconControl} href={cartHref} aria-label={count ? `سبد خرید، ${numberFormat.format(count)} کالا` : "سبد خرید"}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 3h3l3 13h11l3-9H6 M10 21h.01 M18 21h.01" />
          </svg>
          {count > 0 && <span className={styles.cartCount} aria-hidden="true">{numberFormat.format(count)}</span>}
        </Link>
      </div>
    </header>
  );
}
