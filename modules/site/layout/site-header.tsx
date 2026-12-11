"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { cn } from "@/modules/shared/utils/cn";

import { NAV_ITEMS } from "./nav";
import { SiteBrand } from "./site-brand";

export function SiteHeader({ account }: { account: ReactNode }) {
  const pathname = usePathname();

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-6 py-5 md:px-10 md:py-7">
        <SiteBrand />

        <button
          type="button"
          popoverTarget="site-navigation"
          aria-label="باز کردن منو"
          className="ms-auto grid size-11 place-items-center rounded-full text-olive-dark hover:bg-olive-dark/10 md:hidden"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="size-5">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <nav aria-label="ناوبری اصلی" className="hidden items-center gap-1 md:flex lg:gap-4">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={cn(
                "rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors",
                pathname === item.href ? "bg-olive-dark text-cream" : "hover:bg-olive-dark/10",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <nav
          key={pathname}
          id="site-navigation"
          popover="auto"
          aria-label="منوی موبایل"
          className="inset-auto top-19 left-17 m-0 w-45 rounded-2xl border border-olive-dark/30 bg-cream p-2 text-ink shadow-lg md:hidden"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={(event) => event.currentTarget.closest("nav")?.hidePopover()}
              className="block rounded-xl px-3 py-2 text-sm hover:bg-olive-dark/10 aria-[current=page]:font-bold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {account}
      </div>
    </header>
  );
}
