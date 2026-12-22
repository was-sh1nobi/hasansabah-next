"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { ChartNoAxesCombined } from "lucide-react";

import { LogoutButton } from "@/modules/account/ui/logout-button";
import { useUser } from "@/modules/account/ui/user-provider";
import { useSellerReportsAccess } from "@/modules/dashboard/reports/use-seller-reports-access";
import { useCart } from "@/modules/cart/store";
import { loginHref } from "@/modules/account/navigation";
import { dashboardPreview } from "@/modules/dashboard/dashboard-preview";
import { cn } from "@/modules/shared/utils/cn";

import { styles } from "./dashboard-sidebar.styles";

const dashboardPath = "/dashboard";
const navigation = [
  { slug: "", title: "نمای کلی", icon: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z" },
  { slug: "cart", title: "سبد خرید", icon: "M2 3h3l3 13h11l3-9H6 M10 21h.01 M18 21h.01" },
  { slug: "orders", title: "سفارش‌ها", icon: "M4 7l8-4 8 4v10l-8 4-8-4V7Z M4 7l8 4 8-4 M12 11v10" },
  { slug: "preferences", title: "ارسال و پرداخت", icon: "M3 6h18v12H3z M3 10h18 M7 14h3" },
  { slug: "profile", title: "اطلاعات حساب", icon: "M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2" },
  { slug: "reports", title: "آمار و گزارش‌ها", icon: "" },
];

const sidebarClass = "sticky top-0 flex h-svh flex-col overflow-y-auto border-e border-gold/45 bg-olive-dark bg-[url('/backgrounds/footer/main-foot-bg.webp')] bg-cover bg-center px-2 py-4 text-cream sm:px-5 sm:py-7";

export function DashboardSidebar() {
  return (
    <Suspense fallback={<aside className={sidebarClass} aria-hidden="true" />}>
      <SidebarContent />
    </Suspense>
  );
}

function SidebarContent() {
  const { status } = useUser();
  const signedIn = status === "authenticated";
  const canAccessReports = useSellerReportsAccess();
  const cart = useCart();
  const count = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const pathname = usePathname();
  const pageName = pathname === dashboardPath ? "" : pathname.slice(dashboardPath.length + 1).split("/")[0];

  return (
    <aside className={sidebarClass}>
      <Link href="/" className="mx-auto block rounded-lg px-1 text-center sm:px-4" aria-label="حسن صباح، بازگشت به سایت">
        <span className="font-display block text-lg leading-tight sm:text-3xl">حسن صباح</span>
        <span className="mt-1 block text-[10px] text-cream/75 sm:text-sm">پنل کاربری</span>
      </Link>

      <nav aria-label="بخش‌های پنل کاربری" className="mt-6 grid gap-2 border-y border-cream/20 py-4 sm:mt-8">
        {navigation.map(({ slug, title, icon }) => {
          const href = slug === "reports" ? `${dashboardPath}/reports/seller` : slug ? `${dashboardPath}/${slug}` : dashboardPath;
          const active = pageName === slug;
          const isCart = slug === "cart";
          const locked = (!dashboardPreview && !signedIn && !isCart) || (slug === "reports" && !canAccessReports);
          const className = cn(
            "flex min-h-13 flex-col items-center justify-center gap-1 rounded-xl border border-transparent px-1 py-2 text-center text-[11px] leading-4 sm:flex-row sm:justify-start sm:gap-3 sm:px-3 sm:text-sm",
            styles.card,
            locked ? "opacity-55" : active ? styles.activeCard : "hover:bg-cream/10",
          );
          const content = <>
            {slug === "reports" && !locked ? <ChartNoAxesCombined aria-hidden="true" strokeWidth={1.5} className="size-4 shrink-0 sm:size-5" /> : <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0 sm:size-5">
              <path d={locked ? "M6 11h12v10H6z M8 11V7a4 4 0 0 1 8 0v4 M12 15v2" : icon} />
            </svg>}
            {title}
            {isCart && count > 0 && <span className="rounded-full bg-olive/25 px-2 text-xs">{count.toLocaleString("fa-IR")}</span>}
          </>;
          return locked ? <span key={href} aria-disabled="true" title={slug === "reports" ? "فقط مدیران دسترسی دارند" : undefined} className={className}>{content}</span>
            : <Link key={href} href={href} aria-current={active ? "page" : undefined} className={className}>{content}</Link>;
        })}
      </nav>

      <div className="mt-auto grid gap-2 pt-5 text-center text-[11px] sm:text-sm">
        <Link href="/" className="rounded-lg px-1 py-2 hover:bg-cream/10">
          بازگشت به سایت
        </Link>
        {signedIn ? <LogoutButton className="w-full cursor-pointer rounded-lg px-1 py-2 hover:bg-cream/10" />
          : <Link href={loginHref(pathname)} className="rounded-lg bg-cream px-1 py-2 font-bold text-olive-dark">ورود به حساب</Link>}
      </div>
    </aside>
  );
}
