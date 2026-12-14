import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";

import { dashboardPreview } from "@/modules/dashboard/dashboard-preview";
import { DashboardAccess } from "@/modules/dashboard/ui/dashboard-access";
import { DashboardSidebar } from "@/modules/dashboard/ui/dashboard-sidebar";
import { DashboardTopBar } from "@/modules/dashboard/ui/dashboard-top-bar";

export const metadata: Metadata = {
  title: "پنل کاربری | حسن صباح",
  robots: { index: false },
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-svh grid-cols-[5.75rem_minmax(0,1fr)] items-start sm:grid-cols-[13rem_minmax(0,1fr)] lg:grid-cols-[16rem_minmax(0,1fr)]">
      <DashboardSidebar />
      <main className="mx-auto w-full max-w-6xl px-3 py-6 sm:px-7 sm:py-9 lg:px-11 lg:py-12">
        <DashboardTopBar />
        <Suspense fallback={<p role="status">در حال باز کردن پنل…</p>}>
          {dashboardPreview ? children : <DashboardAccess>{children}</DashboardAccess>}
        </Suspense>
      </main>
    </div>
  );
}
