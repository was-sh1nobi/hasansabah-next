"use client";

import { useState } from "react";
import type { Order } from "@/modules/dashboard/model";
import { DashboardContent } from "@/modules/dashboard/ui/dashboard-data";
import OrdersHero from "./orders.hero";
import { OrdersFilters } from "./orders.filters";
import { OrdersTable } from "./orders.table";
import { OrdersPagination } from "./orders.pagination";
import { additionalPreviewOrders, countOrders, filterOrders, pageSize, type OrderFilter } from "./orders.model";
import { styles } from "./orders.styles";

export default function OrdersPage() {
  return <DashboardContent previewAdditionalOrders={additionalPreviewOrders}>{({ orders }) => <OrdersView orders={orders} />}</DashboardContent>;
}

function OrdersView({ orders }: { orders: Order[] }) {
  const [status, setStatus] = useState<OrderFilter>("all");
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState("all");
  const [page, setPage] = useState(1);
  const [now] = useState(() => Date.now());

  function update(action: () => void) {
    action();
    setPage(1);
  }

  function reset() {
    update(() => { setStatus("all"); setQuery(""); setPeriod("all"); });
  }

  const counts = countOrders(orders);
  const filtered = filterOrders(orders, status, query, period, now);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pages);
  const visible = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className={styles.page}>
      <OrdersHero counts={counts} />
      <OrdersFilters counts={counts} status={status} query={query} period={period}
        onStatusChange={(value) => update(() => setStatus(value))}
        onQueryChange={(value) => update(() => setQuery(value))}
        onPeriodChange={(value) => update(() => setPeriod(value))}
      />
      <section className={styles.tablePanel} aria-label="فهرست سفارش‌ها">
        <OrdersTable orders={visible} hasOrders={orders.length > 0} onReset={reset} />
        <OrdersPagination page={currentPage} pages={pages} total={filtered.length} onChange={setPage} />
      </section>
    </div>
  );
}
