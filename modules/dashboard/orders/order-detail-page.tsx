"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SHIPPING_METHODS, type Order } from "@/modules/dashboard/model";
import { DashboardContent } from "@/modules/dashboard/ui/dashboard-data";
import { OrderTimeline } from "@/modules/dashboard/ui/order-timeline";
import { additionalPreviewOrders, date, number, orderHref, statusLabel } from "./orders.model";
import { OrderProducts } from "./orders.products";
import { styles } from "./orders.styles";

export default function OrderDetailPage({ orderId, invoice = false }: { orderId: string; invoice?: boolean }) {
  return (
    <DashboardContent previewAdditionalOrders={additionalPreviewOrders}>
      {({ orders }) => {
        const order = orders.find(({ id }) => id === orderId);
        return order ? <OrderDetail order={order} invoice={invoice} /> : (
          <section className={styles.details}>
            <h2 className="text-xl font-bold text-olive-dark">سفارش پیدا نشد</h2>
            <p className="text-sm text-ink-muted">این سفارش در فهرست سفارش‌های حساب شما وجود ندارد.</p>
            <Link href="/dashboard/orders" className={`${styles.action} w-fit`}>بازگشت به سفارش‌ها</Link>
          </section>
        );
      }}
    </DashboardContent>
  );
}

function OrderDetail({ order, invoice }: { order: Order; invoice: boolean }) {
  const shipping = SHIPPING_METHODS.find((method) => method.value === order.shipping)?.title;

  return (
    <div className={styles.page}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-extrabold text-olive-dark">
          سفارش <bdi>#{order.id}</bdi>
        </h2>
        <Link href="/dashboard/orders" className={`${styles.action} gap-1.5 px-3 py-2`}><ArrowRight size={14} aria-hidden="true" /> بازگشت به سفارش‌ها</Link>
      </div>
      <section className={styles.details} aria-label="اطلاعات سفارش">
        <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
          <div className="grid gap-1"><dt className="text-[#756751]">تاریخ ثبت</dt><dd><time dateTime={order.date}>{date.format(new Date(order.date))}</time></dd></div>
          <div className="grid gap-1"><dt className="text-[#756751]">وضعیت ارسال</dt><dd><span className={styles.badge} data-status={order.status}>{statusLabel(order.status)}</span></dd></div>
          <div className="grid gap-1"><dt className="text-[#756751]">روش ارسال</dt><dd>{shipping ?? "ثبت نشده"}</dd></div>
        </dl>
        <div className="grid gap-3 border-t border-[#d7bd94] pt-4">
          <h2 className="font-bold">محصولات سفارش</h2>
          <OrderProducts order={order} />
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-[#d7bd94] pt-4 font-bold">
          <span>مبلغ کل</span><span>{number.format(order.total)} تومان</span>
        </div>
        {invoice && <p className="text-xs text-[#756751]">این خلاصه بر اساس اطلاعات ثبت‌شده سفارش است؛ فاکتور رسمی هنوز در دسترس نیست.</p>}
        {invoice ? (
          <Link href={orderHref(order.id)} className={`${styles.action} w-fit px-3 py-2`}>مشاهده جزئیات سفارش</Link>
        ) : order.status === "delivered" ? (
          <Link href={orderHref(order.id, "invoice")} className={`${styles.primaryAction} w-fit px-3 py-2`}>مشاهده فاکتور</Link>
        ) : null}
      </section>
      {!invoice && <section id="tracking" className={`${styles.details} scroll-mt-5`} aria-label="پیگیری سفارش">
        <h2 className="font-bold">پیگیری سفارش</h2>
        <OrderTimeline status={order.status} placedAt={order.date} />
      </section>}
    </div>
  );
}
