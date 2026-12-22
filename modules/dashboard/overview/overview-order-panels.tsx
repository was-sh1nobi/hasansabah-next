"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { cartMoney } from "@/modules/cart/ui/cart-model";
import { cartService } from "@/modules/cart/store";
import type { Order } from "@/modules/dashboard/model";
import { OrderTimeline, type OrderTimelineStep } from "@/modules/dashboard/ui/order-timeline";
import { HASAN_SABAH_RICE as quickBuyProduct } from "@/modules/shop/shop.data";
import { styles } from "./overview.styles";

const date = new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeZone: "UTC" });
const steps: readonly OrderTimelineStep[] = [
  { id: "placed", label: "ثبت سفارش" },
  { id: "preparing", label: "آماده‌سازی در انبار" },
  { id: "shipping", label: "در حال ارسال" },
  { id: "delivered", label: "تحویل سفارش" },
];

export function OverviewOrderPanels({ orders }: { orders: readonly Order[] }) {
  const router = useRouter();
  const [latest] = orders.toSorted((a, b) => b.date.localeCompare(a.date));

  return (
    <div className={styles.orderPanels}>
      <section className={styles.orderPanel} aria-labelledby="quick-buy">
        <h2 id="quick-buy" className={styles.panelTitle}>خرید سریع</h2>
        <div className={styles.quickBuyItem}>
          {quickBuyProduct.image && (
            <div className={styles.productImage}>
              <Image src={quickBuyProduct.image} alt="" fill sizes="96px" />
            </div>
          )}
          <div className={styles.productInfo}>
            <h3>{quickBuyProduct.name}</h3>
            <p>{quickBuyProduct.weightLabel} · {quickBuyProduct.price === undefined ? "قیمت روز" : cartMoney(quickBuyProduct.price)}</p>
            <button
              type="button"
              className={styles.quickBuyAction}
              onClick={() => {
                cartService.add(quickBuyProduct.id);
                router.push("/dashboard/cart");
              }}
            >
              افزودن به سبد خرید
            </button>
          </div>
        </div>
      </section>
      <section className={styles.orderPanel} aria-labelledby="track-latest-order">
        <div className={styles.trackingIntro}>
          <div>
            <h2 id="track-latest-order" className={styles.panelTitle}>پیگیری آخرین سفارش</h2>
            {latest ? (
              <p>سفارش <bdi>#{latest.id}</bdi> <span aria-hidden="true">·</span> <time dateTime={latest.date}>{date.format(new Date(latest.date))}</time></p>
            ) : <p>هنوز سفارشی برای پیگیری ندارید.</p>}
          </div>
          <div className={styles.trackingArtwork} aria-hidden="true">
            <Image src="/images/dashboard/rice-bag-overview-dashboard-compressed.webp" alt="" fill sizes="(max-width: 640px) 40vw, 220px" />
          </div>
        </div>
        {latest && <OrderTimeline className={styles.trackingSteps} steps={steps} status={latest.status} label={`مراحل سفارش ${latest.id}`} />}
      </section>
    </div>
  );
}
