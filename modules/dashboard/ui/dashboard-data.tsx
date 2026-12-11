"use client";

import { useQuery } from "@tanstack/react-query";
import type { ReactNode } from "react";
import type { DashboardData } from "@/modules/dashboard/model";
import { dashboardQuery } from "@/modules/dashboard/api/dashboard-query";

export function DashboardContent({ children }: { children: (data: DashboardData) => ReactNode }) {
  const { data, isError, refetch } = useQuery(dashboardQuery);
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
