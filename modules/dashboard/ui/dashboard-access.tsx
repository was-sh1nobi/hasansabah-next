"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useUser } from "@/modules/account/ui/user-provider";
import { loginHref } from "@/modules/account/navigation";

export function DashboardAccess({ children }: { children: ReactNode }) {
  const { status, refetch } = useUser();
  const pathname = usePathname();
  const router = useRouter();
  const isCart = pathname === "/dashboard/cart";
  const href = loginHref(pathname);

  useEffect(() => {
    if (!isCart && status === "guest") router.replace(href);
  }, [href, isCart, router, status]);

  if (isCart) return children;
  if (status === "authenticated") return children;
  if (status === "error") return <div role="alert">بررسی نشست ممکن نشد. <button className="underline" onClick={() => void refetch()}>تلاش دوباره</button></div>;
  if (status === "guest") return <Link href={href} className="underline">ورود به حساب</Link>;
  return <p role="status">در حال بررسی نشست…</p>;
}
