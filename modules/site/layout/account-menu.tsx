"use client";

import Link from "next/link";

import { useUser } from "@/modules/account/ui/user-provider";
import { LogoutButton } from "@/modules/account/ui/logout-button";

export function AccountMenu() {
  const { status, user } = useUser();
  function closeMenu() {
    document.getElementById("account-menu")?.hidePopover();
  }

  return (
    <>
      <button
        type="button"
        popoverTarget="account-menu"
        aria-label="حساب کاربری"
        title="حساب کاربری"
        className="grid size-11 shrink-0 place-items-center rounded-full border border-olive-dark/40 bg-cream/50 text-olive-dark transition-colors hover:bg-cream"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <circle cx="12" cy="8" r="3.5" />
          <path d="M4.5 21v-1.5a5 5 0 0 1 5-5h5a5 5 0 0 1 5 5V21Z" />
        </svg>
      </button>

      <div
        id="account-menu"
        popover="auto"
        aria-label="گزینه‌های حساب کاربری"
        className="inset-auto top-19 left-6 m-0 w-60 rounded-2xl border border-olive-dark/35 bg-cream p-3 text-ink shadow-lg md:top-23 md:left-10 min-[80rem]:left-[calc((100vw-80rem)/2+2.5rem)]"
      >
        <Link href="/dashboard/cart" onClick={closeMenu} className="mb-1 block rounded-xl px-3 py-2 text-sm hover:bg-olive-dark/10">سبد خرید</Link>
        {status === "authenticated" ? (
          <>
            <p className="px-2 pt-2 text-xs text-ink-muted">حساب کاربری</p>
            <p className="px-2 pb-3 font-bold wrap-anywhere">{user?.name ?? "حساب من"}</p>
            <Link href="/dashboard" onClick={closeMenu} className="mb-2 block rounded-xl bg-olive-dark px-3 py-2 text-sm text-cream hover:bg-olive">
              پنل کاربری
            </Link>
            <LogoutButton className="w-full cursor-pointer rounded-xl px-2 py-2 text-start text-sm hover:bg-olive-dark/10" />
          </>
        ) : (
          <div className="grid gap-1">
            <Link href="/login" onClick={closeMenu} className="rounded-xl px-3 py-2 text-sm hover:bg-olive-dark/10">
              ورود به حساب
            </Link>
            <Link href="/register" onClick={closeMenu} className="rounded-xl bg-olive-dark px-3 py-2 text-sm text-cream hover:bg-olive">
              ساخت حساب کاربری
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
