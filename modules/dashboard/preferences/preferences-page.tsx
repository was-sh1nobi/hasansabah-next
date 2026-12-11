"use client";

import Link from "next/link";
import { DashboardHeader } from "@/modules/dashboard/ui/dashboard-header";
import { useState, type FormEvent } from "react";

import { DashboardContent } from "@/modules/dashboard/ui/dashboard-data";
import { useSavePreferences } from "@/modules/dashboard/api/use-dashboard-mutations";
import { HomepageOrnament } from "@/modules/site/home/homepage.divider";
import { PAYMENT_METHODS, SHIPPING_METHODS, type CheckoutPreferences } from "@/modules/dashboard/model";

import styles from "./preferences.module.css";
import surface from "../ui/dashboard-surface.module.css";

const icons = {
  shipping: "M3 5h11v12H3z M14 9h4l3 4v4h-7 M14 13h7 M9 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z M19 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  payment: "M3 5h18v14H3z M3 10h18 M7 14h3m-3 2h2",
  "iran-post": "M3 6h12v10H3z M15 9h3l3 4v3h-6 M8 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z M20 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  chapar: "m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z M4 7.5l8 4.5 8-4.5M12 12v9 M8 5.3l8 4.5",
  online: "M3 5h18v14H3z M3 10h18 M7 15h4",
  "card-to-card": "M3 11h13v9H3z M3 14h13 M8 8V4h13v10h-2 M8 7h13",
  sheba: "m3 9 9-5 9 5H3z M5 19h14 M7 10v6m5-6v6m5-6v6",
  home: "m3 11 9-7 9 7 M6 10v10h12V10 M10 20v-6h4v6",
  arrow: "M5 12h14 m-6-6 6 6-6 6",
};

type IconName = keyof typeof icons;
type ChoiceIcon = NonNullable<CheckoutPreferences[keyof CheckoutPreferences]>;

function Icon({ name, className }: { name: IconName; className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={icons[name]} />
    </svg>
  );
}

type MethodOption<Value extends ChoiceIcon> = {
  value: Value;
  title: string;
  description: string;
};

function MethodChoices<Value extends ChoiceIcon>({
  id,
  label,
  options,
  selected,
  onChange,
  disabled,
}: {
  id: "shipping" | "payment";
  label: string;
  options: readonly MethodOption<Value>[];
  selected: Value | null;
  onChange: (value: Value | null) => void;
  disabled: boolean;
}) {
  return (
    <fieldset id={id} disabled={disabled} className={`${surface.frame} min-w-0 scroll-mt-6 px-3 pt-4 pb-5 sm:px-5 sm:pt-5`}>
      <legend className="sr-only">{label}</legend>
      <div aria-hidden="true" className="mb-4 flex items-center gap-2 text-[#704b21] sm:gap-3">
        <Icon name={id} className="size-6 shrink-0 sm:size-8" />
        <span className="font-display text-xl leading-tight text-olive-dark sm:text-3xl">{label}</span>
        <span className="ms-auto hidden min-w-8 flex-1 items-center text-[#a67437]/65 sm:flex">
          <span className="h-px flex-1 bg-linear-to-l from-current to-transparent" />
          <HomepageOrnament />
        </span>
      </div>
      <div className="grid gap-2.5">
        {options.map(({ value, title, description }) => (
          <label key={value} className={styles.method}>
            <input
              type="radio"
              name={id}
              value={value}
              checked={selected === value}
              onChange={() => onChange(value)}
              className="size-4 shrink-0 accent-olive-dark"
            />
            <span className="min-w-0">
              <span className="font-display block text-lg leading-tight text-olive-dark sm:text-2xl">{title}</span>
              <span className="mt-1 block text-xs leading-5 text-ink-muted sm:text-sm">{description}</span>
            </span>
            <span aria-hidden="true" data-method={value} className={styles.placeholder}>
              <Icon name={value} className="size-5 sm:size-8" />
            </span>
          </label>
        ))}
      </div>
      {selected && (
        <button type="button" onClick={() => onChange(null)} className="mt-2 cursor-pointer text-xs text-ink-muted underline underline-offset-3 hover:text-ink disabled:cursor-wait">
          پاک کردن انتخاب
        </button>
      )}
    </fieldset>
  );
}

function PreferencesForm({ saved }: { saved: CheckoutPreferences }) {
  const { mutateAsync: savePreferences, isPending: pending } = useSavePreferences();
  const [draft, setDraft] = useState(saved);
  const [message, setMessage] = useState<"saved" | "error" | null>(null);
  const changed = draft.shipping !== saved.shipping || draft.payment !== saved.payment;

  function changePreferences(preferences: CheckoutPreferences) {
    setDraft(preferences);
    setMessage(null);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!changed || pending) return;

    setMessage(null);
    try {
      setDraft(await savePreferences(draft));
      setMessage("saved");
    } catch {
      setMessage("error");
    }
  }

  return (
    <div className={surface.page}>
      <DashboardHeader title="ارسال و پرداخت" description="روش دلخواهت رو برای ارسال بسته و پرداخت سفارش انتخاب کن." breadcrumb="ارسال و پرداخت" />

      <form method="post" onSubmit={submit}>
        <div className={styles.panelGrid}>
          <MethodChoices
            id="shipping"
            label="روش ارسال"
            options={SHIPPING_METHODS}
            selected={draft.shipping}
            onChange={(shipping) => changePreferences({ ...draft, shipping })}
            disabled={pending}
          />
          <MethodChoices
            id="payment"
            label="روش پرداخت"
            options={PAYMENT_METHODS}
            selected={draft.payment}
            onChange={(payment) => changePreferences({ ...draft, payment })}
            disabled={pending}
          />
        </div>

        <div className="mt-6 grid items-center gap-3 sm:mt-8 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-5">
          <button type="submit" disabled={!changed || pending} className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-olive-dark px-4 py-2.5 text-sm font-bold text-cream hover:bg-olive disabled:cursor-default disabled:opacity-55 sm:px-6">
            <Icon name="arrow" className="size-4" />
            {pending ? "در حال ذخیره…" : "ذخیرهٔ انتخاب‌ها"}
          </button>
          <div aria-hidden="true" className="hidden items-center text-[#a67437]/70 sm:flex">
            <span className="h-px flex-1 bg-linear-to-l from-transparent to-current" />
            <HomepageOrnament />
            <span className="h-px flex-1 bg-linear-to-r from-transparent to-current" />
          </div>
          <Link href="/dashboard" className="inline-flex min-h-11 items-center justify-center rounded-full border border-olive-dark/55 bg-cream/50 px-4 py-2.5 text-center text-sm text-olive-dark hover:bg-cream">
            بازگشت به نمای کلی
          </Link>
        </div>
        {message === "saved" && <p role="status" className="mt-2 text-sm text-olive-dark">انتخاب‌ها ذخیره شدند.</p>}
        {message === "error" && <p role="alert" className="mt-2 text-sm text-red-800">ذخیره ممکن نشد. دوباره امتحان کن.</p>}
        <p className="mt-2 text-xs leading-5 text-ink-muted">
          انتخاب‌ها به‌عنوان ترجیح حساب ذخیره می‌شن.
        </p>
      </form>
    </div>
  );
}

export default function PreferencesPage() {
  return <DashboardContent>{({ preferences }) => <PreferencesForm saved={preferences} />}</DashboardContent>;
}
