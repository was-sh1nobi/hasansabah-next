"use client";

import { useQuery } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { useUser } from "@/modules/account/ui/user-provider";
import { dashboardPreview } from "@/modules/dashboard/dashboard-preview";
import type { DashboardData } from "@/modules/dashboard/model";
import { dashboardQuery } from "@/modules/dashboard/api/dashboard-query";
import { HASAN_SABAH_RICE } from "@/modules/shop/shop.data";

const previewItem = { productId: HASAN_SABAH_RICE.id, name: HASAN_SABAH_RICE.name, weight: "۱۰ کیلویی", quantity: 1 };
const previewData: DashboardData = {
  profile: { name: "کاربر آزمایشی", identifier: "preview@example.test" },
  orders: [
    { id: "10942", date: "2026-12-10", total: 2_450_000, status: "shipping", items: [previewItem] },
    { id: "10876", date: "2026-11-24", total: 5_200_000, status: "delivered", items: [{ ...previewItem, quantity: 2 }] },
    { id: "10617", date: "2026-11-15", total: 1_350_000, status: "delivered", items: [previewItem] },
  ],
  preferences: { shipping: null, payment: null },
  loyaltyPoints: 680,
  walletCredit: 450_000,
};

export function DashboardContent({ children, previewAdditionalOrders = [] }: { children: (data: DashboardData) => ReactNode; previewAdditionalOrders?: DashboardData["orders"] }) {
  const { status } = useUser();
  const showPreview = dashboardPreview && status !== "authenticated";
  const { data, isError, refetch } = useQuery({ ...dashboardQuery, enabled: !showPreview });
  if (showPreview) return children({ ...previewData, orders: [...previewData.orders, ...previewAdditionalOrders] });
  if (data) return children(data);
  if (isError) {
    return (
      <div role="alert" className="rounded-2xl border border-olive-dark/20 bg-cream/70 p-5">
        دریافت اطلاعات پنل ممکن نشد.{" "}
        <button type="button" className="cursor-pointer font-bold underline" onClick={() => void refetch()}>
          تلاش دوباره
        </button>
      </div>
    );
  }
  return <p role="status" className="text-sm text-ink-muted">در حال دریافت اطلاعات پنل…</p>;
}
