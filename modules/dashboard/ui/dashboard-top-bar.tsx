"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useState, useSyncExternalStore } from "react";

import { useUser } from "@/modules/account/ui/user-provider";
import { useSellerReportsAccess } from "@/modules/dashboard/reports/use-seller-reports-access";
import { useCart } from "@/modules/cart/store";
import { dashboardQuery } from "@/modules/dashboard/api/dashboard-query";
import { dashboardPreview } from "@/modules/dashboard/dashboard-preview";
import { ShopIcon } from "@/modules/shop/shop.icons";
import { SHOP_PRODUCTS } from "@/modules/shop/shop.data";
import { cartItemId } from "@/modules/cart/ui/cart-model";
import { dashboardPages, getDashboardPage } from "./dashboard-pages";
import { styles } from "./dashboard-top-bar.styles";

const cartHref = "/dashboard/cart";
const destinations = [
  { title: "نمای کلی پیشخوان", href: "/dashboard" },
  ...dashboardPages.map(({ searchTitle, path }) => ({ title: searchTitle, href: path })),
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

function DashboardSearch({ canAccessDashboard, isCart }: { canAccessDashboard: boolean; isCart: boolean }) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const cart = useCart();
  const canAccessReports = useSellerReportsAccess();
  const term = normalizeSearch(query);
  const options = isCart
    ? SHOP_PRODUCTS.filter(({ id }) => cart[id] > 0).map(({ id, name, weightLabel }) => ({
      title: `${name} (${weightLabel})`, href: `${cartHref}#${cartItemId(id)}`,
    }))
    : destinations.filter(({ href }) => (canAccessDashboard || href === cartHref) && (href !== "/dashboard/reports/seller" || canAccessReports));
  const matches = term ? options.filter(({ title }) => normalizeSearch(title).includes(term)) : [];
  const placeholder = isCart ? "جستجو در سبد خرید..." : "جست‌وجو در پنل...";

  return (
    <form className={styles.search} role="search" aria-label={placeholder} onSubmit={(event) => {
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
      <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} aria-label={placeholder} placeholder={placeholder} />
      {term && (
        <div className={styles.results}>
          {matches.length ? (
            <ul>{matches.map(({ title, href }) => (
              <li key={href}><Link href={href} onClick={() => setQuery("")}>{title}</Link></li>
            ))}</ul>
          ) : <p role="status">{isCart ? "کالایی پیدا نشد." : "بخشی پیدا نشد."}</p>}
        </div>
      )}
    </form>
  );
}

export function DashboardTopBar() {
  return (
    <Suspense fallback={<div className="mb-4 min-h-20 border-b border-[#ae895780]" aria-hidden="true" />}>
      <DashboardTopBarContent />
    </Suspense>
  );
}

function DashboardTopBarContent() {
  const pathname = usePathname();
  const page = getDashboardPage(pathname);
  const { status, user } = useUser();
  const signedIn = status === "authenticated";
  const sessionName = user?.name?.trim();
  const { data } = useQuery({ ...dashboardQuery, enabled: !page && signedIn && !sessionName });
  const name = signedIn ? sessionName || data?.profile?.name?.trim() : dashboardPreview ? "کاربر آزمایشی" : undefined;
  const date = useSyncExternalStore(subscribeToDate, getLocalDate, () => "");
  const cart = useCart();
  const count = Object.values(cart).reduce((total, quantity) => total + quantity, 0);

  return (
    <header className={styles.topBar}>
      <div className={styles.greeting}>
        {page ? <>
          <nav className="mb-1.5 flex flex-wrap items-center gap-1.5 text-[0.7rem] text-[#6b5b40]" aria-label="مسیر صفحه">
            <Link href="/dashboard" className="hover:underline">پنل کاربری</Link><span aria-hidden="true">/</span><span aria-current="page">{page.breadcrumb}</span>
          </nav>
          <h1 className="text-[clamp(0.95rem,1.65vw,1.3rem)] leading-[1.5] font-extrabold wrap-anywhere">{page.title}</h1>
          <span className={styles.date}>{page.description}</span>
        </> : <>
          <p>{name ? `سلام ${name} عزیز، خوش آمدید` : "سلام، خوش آمدید"}</p>
          <span className={styles.date}>{date}</span>
        </>}
      </div>
      <div className={styles.tools}>
        <DashboardSearch key={pathname} canAccessDashboard={signedIn || dashboardPreview} isCart={pathname === cartHref} />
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
