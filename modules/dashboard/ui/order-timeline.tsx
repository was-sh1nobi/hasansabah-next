import type { Order } from "@/modules/dashboard/model";
import type { CSSProperties } from "react";
import { styles } from "./order-timeline.styles";

export type OrderTimelineStage = "placed" | "preparing" | "shipping" | "delivered";
export type OrderTimelineStep = {
  id: OrderTimelineStage;
  label: string;
};
export type OrderTimelineProps = {
  status: Order["status"];
  placedAt?: string;
  /** Actual event timestamps from the API; omitted dates are never inferred. */
  stageDates?: Partial<Record<OrderTimelineStage, string>>;
  steps?: readonly OrderTimelineStep[];
  className?: string;
  label?: string;
};

const defaultSteps: readonly OrderTimelineStep[] = [
  { id: "placed", label: "ثبت سفارش" },
  { id: "preparing", label: "آماده‌سازی" },
  { id: "shipping", label: "در حال ارسال" },
  { id: "delivered", label: "تحویل" },
];
const stageOrder: Record<OrderTimelineStage, number> = { placed: 0, preparing: 1, shipping: 2, delivered: 3 };
const paths: Record<OrderTimelineStage, string> = {
  placed: "m7 12 3 3 7-7",
  preparing: "m12 3 9 5-9 5-9-5 9-5Z M3 8v9l9 5 9-5V8 M12 13v9 M7 5.8l9 5",
  shipping: "M3 5h11v12H3z M14 9h4l3 4v4h-7 M7 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4 M18 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4",
  delivered: "M5 7h14l2 14H3L5 7Z M9 8V5a3 3 0 0 1 6 0v3",
};
const date = new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeZone: "UTC" });
function EventDate({ value }: { value?: string }) {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : <time dateTime={value}>{date.format(parsed)}</time>;
}

/** Pure presentation: updating props updates the timeline, with no fetch or copied state. */
export function OrderTimeline({ status, placedAt, stageDates, steps = defaultSteps, className = "", label = "مراحل سفارش" }: OrderTimelineProps) {
  if (status === "cancelled") return <p role="status" className={`${styles.cancelled} ${className}`}>این سفارش لغو شده است.</p>;
  const active = stageOrder[status];
  return (
    <ol className={`${styles.progress} ${className}`} aria-label={label} aria-live="polite" style={{ "--timeline-steps": Math.max(1, steps.length) } as CSSProperties}>
      {steps.map((step) => {
        const complete = stageOrder[step.id] <= active;
        const current = step.id === status;
        return (
          <li key={step.id} data-complete={complete} data-current={current} aria-current={current ? "step" : undefined}>
            <span><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={stageOrder[step.id] < active ? paths.placed : paths[step.id]} /></svg></span>
            <small>{step.label}<span className="sr-only">{current ? "، مرحله فعلی" : complete ? "، انجام شده" : "، در انتظار"}</span></small>
            <EventDate value={stageDates?.[step.id] ?? (step.id === "placed" ? placedAt : undefined)} />
          </li>
        );
      })}
    </ol>
  );
}
