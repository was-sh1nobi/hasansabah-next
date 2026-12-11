import Link from "next/link";
import type { ReactNode } from "react";
import styles from "@/modules/dashboard/ui/dashboard-surface.module.css";

export function DashboardHeader({ title, description, breadcrumb }: { title: ReactNode; description: string; breadcrumb: string }) {
  return (
    <>
      <div aria-hidden="true" className={styles.landscape} />
      <header className="relative mb-6 flex flex-col gap-3 sm:mb-8 sm:min-h-28 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
        <div className="min-w-0">
          <h1 className="font-display wrap-anywhere text-4xl leading-tight text-olive-dark sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-ink-muted">{description}</p>
        </div>
        <nav aria-label="مسیر صفحه" className="flex w-fit shrink-0 items-center gap-2 rounded-full bg-cream/85 px-3 py-1.5 text-xs text-olive-dark">
          <Link href="/dashboard" className="font-bold hover:underline">پنل</Link>
          <span aria-hidden="true">‹</span>
          <span aria-current="page">{breadcrumb}</span>
        </nav>
      </header>
    </>
  );
}
