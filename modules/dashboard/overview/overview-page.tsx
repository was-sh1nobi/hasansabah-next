"use client";

import { RecentOrders } from "@/modules/dashboard/ui/recent-orders";
import { DashboardContent } from "@/modules/dashboard/ui/dashboard-data";
import { OverviewOrderPanels } from "./overview-order-panels";
import { OverviewStats } from "./overview-stats";
import styles from "./overview.module.css";

export default function DashboardPage() {
  return (
    <DashboardContent>
      {({ orders, loyaltyPoints, walletCredit }) => (
        <div className={styles.page}>
          <h1 className="sr-only">نمای کلی حساب</h1>
          <OverviewStats orders={orders} loyaltyPoints={loyaltyPoints} walletCredit={walletCredit} />
          <section className={styles.recentPanel} aria-labelledby="recent-orders">
            <h2 id="recent-orders" className={styles.panelTitle}>سفارش‌های اخیر</h2>
            <RecentOrders orders={orders} limit={3} layout="table" />
          </section>
          <OverviewOrderPanels orders={orders} />
        </div>
      )}
    </DashboardContent>
  );
}
