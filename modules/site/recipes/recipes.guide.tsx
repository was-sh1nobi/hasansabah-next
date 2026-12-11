"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";

import { cn } from "@/modules/shared/utils/cn";

import {
  DEFAULT_RICE_TYPE,
  DEFAULT_SERVING_STYLE,
  RICE_TYPES,
  SERVING_STYLES,
  getRecipe,
  type Option,
  type RiceTypeId,
  type ServingStyleId,
} from "./recipes.data";

const PERSIAN_DIGITS = ["۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

// Add image paths here when the two decorative selector sketches are ready.
const SELECTOR_IMAGES = {
  riceStalk: undefined as string | undefined,
  servingDish: undefined as string | undefined,
};

function ImageSlot({
  src,
  alt,
  label,
  className,
}: {
  src?: string;
  alt: string;
  label: string;
  className?: string;
}) {
  if (src) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 420px, 100vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "border-olive/30 bg-cream/25 text-ink-muted relative flex items-center justify-center border border-dashed px-3 text-center",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="border-olive/50 absolute start-2 top-2 size-4 border-s border-t"
      />
      <span className="text-xs leading-5 sm:text-[13px]">{label}</span>
      <span
        aria-hidden="true"
        className="border-olive/50 absolute end-2 bottom-2 size-4 border-e border-b"
      />
    </div>
  );
}

function RadioPillGroup<T extends string>({
  name,
  legend,
  options,
  value,
  onChange,
}: {
  name: string;
  legend: string;
  options: Option<T>[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="text-ink mx-auto mb-4 text-center text-lg font-bold sm:text-xl">
        {legend}
      </legend>
      <div className="mx-auto flex max-w-[260px] flex-col gap-2.5">
        {options.map((opt) => {
          const checked = opt.id === value;
          return (
            <label
              key={opt.id}
              className={cn(
                "has-[:focus-visible]:ring-olive-dark/50 relative flex cursor-pointer items-center justify-center rounded-full border px-10 py-2 text-sm font-medium transition-colors select-none has-[:focus-visible]:ring-2 sm:text-[15px]",
                checked
                  ? "border-olive-dark/45 bg-olive/28 text-ink"
                  : "border-olive-dark/25 bg-cream/35 text-ink/85 hover:bg-cream/60",
              )}
            >
              <input
                type="radio"
                name={name}
                value={opt.id}
                checked={checked}
                onChange={() => onChange(opt.id)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  "absolute start-3.5 flex size-4 items-center justify-center rounded-full transition-colors",
                  checked
                    ? "bg-olive-dark"
                    : "border-olive-dark/45 border bg-transparent",
                )}
              >
                {checked && (
                  <span className="bg-cream size-1.5 rounded-full" />
                )}
              </span>
              <span>{opt.label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function IconClock() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5 shrink-0"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function IconPot() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5 shrink-0"
    >
      <path d="M4 11h16" />
      <path d="M6 11v6a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-6" />
      <path d="M9 7V5M12 7V4M15 7V5" />
    </svg>
  );
}

function IconDrop() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5 shrink-0"
    >
      <path d="M12 3.5C12 3.5 6 10.2 6 14.5a6 6 0 0 0 12 0C18 10.2 12 3.5 12 3.5Z" />
    </svg>
  );
}

function IconUsers() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5 shrink-0"
    >
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 18.5a5.5 5.5 0 0 1 11 0" />
      <circle cx="16.5" cy="9.5" r="2.2" />
      <path d="M16 14.2a4.2 4.2 0 0 1 4.5 4.3" />
    </svg>
  );
}

function IconBulb() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5 shrink-0"
    >
      <path d="M9 18h6M10 21h4" />
      <path d="M8.5 14.5C7 13.2 6 11.4 6 9.5a6 6 0 1 1 12 0c0 1.9-1 3.7-2.5 5-.5.5-.8 1.2-.8 2h-5.4c0-.8-.3-1.5-.8-2Z" />
    </svg>
  );
}

export function RecipesGuide() {
  const [draftRice, setDraftRice] = useState<RiceTypeId>(DEFAULT_RICE_TYPE);
  const [draftStyle, setDraftStyle] = useState<ServingStyleId>(
    DEFAULT_SERVING_STYLE,
  );
  const [activeRice, setActiveRice] = useState<RiceTypeId>(DEFAULT_RICE_TYPE);
  const [activeStyle, setActiveStyle] = useState<ServingStyleId>(
    DEFAULT_SERVING_STYLE,
  );

  const recipe = getRecipe(activeRice, activeStyle);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setActiveRice(draftRice);
    setActiveStyle(draftStyle);
    document
      .getElementById("recipe-result")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const stats = [
    { label: "زمان آماده‌سازی", value: recipe.prepTime, icon: <IconClock /> },
    { label: "زمان دم‌کشی", value: recipe.steamTime, icon: <IconPot /> },
    { label: "نسبت آب", value: recipe.waterRatio, icon: <IconDrop /> },
    { label: "مقدار پیشنهادی", value: recipe.servings, icon: <IconUsers /> },
  ];

  return (
    <div className="mx-auto max-w-5xl px-5 pb-16 sm:px-8 md:pb-24">
      {/* Ornamental selector frame */}
      <form
        onSubmit={handleSubmit}
        aria-label="انتخاب نوع برنج و سبک پذیرایی"
        className="border-olive-dark/45 bg-cream/25 relative rounded-2xl border p-2 shadow-[0_14px_34px_-24px_rgba(44,53,32,0.5)]"
      >
        <div className="border-olive-dark/25 relative rounded-xl border px-5 py-7 sm:px-8 sm:py-8">
          <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:grid-cols-[112px_minmax(0,1fr)_auto_minmax(0,1fr)_112px] lg:gap-6">
            <ImageSlot
              src={SELECTOR_IMAGES.riceStalk}
              alt="تصویر تزئینی خوشه برنج"
              label="جای تصویر خوشه برنج"
              className="hidden aspect-square w-28 rounded-lg lg:flex"
            />

            <RadioPillGroup
              name="rice-type"
              legend="نوع برنج"
              options={RICE_TYPES}
              value={draftRice}
              onChange={setDraftRice}
            />

            <span
              aria-hidden="true"
              className="bg-olive-dark/20 hidden h-32 w-px md:block"
            />

            <RadioPillGroup
              name="serving-style"
              legend="سبک پذیرایی"
              options={SERVING_STYLES}
              value={draftStyle}
              onChange={setDraftStyle}
            />

            <ImageSlot
              src={SELECTOR_IMAGES.servingDish}
              alt="تصویر تزئینی ظرف پذیرایی"
              label="جای تصویر ظرف پذیرایی"
              className="hidden aspect-square w-28 rounded-lg lg:flex"
            />
          </div>

          <div className="mt-7 flex justify-center">
            <button
              type="submit"
              className="bg-olive-dark text-cream hover:bg-olive focus-visible:ring-olive-dark/50 cursor-pointer rounded-full px-10 py-2.5 text-sm font-medium shadow-[0_10px_24px_-12px_rgba(28,32,21,0.85)] transition-colors focus-visible:ring-2 focus-visible:outline-none sm:text-base"
            >
              نشان دادن دستور پخت
            </button>
          </div>
        </div>
      </form>

      {/* Active recipe output */}
      <section
        id="recipe-result"
        aria-live="polite"
        className="mt-12 scroll-mt-24 md:mt-16"
      >
        <header className="text-center">
          <h2 className="font-display text-ink text-2xl leading-snug sm:text-3xl lg:text-[2.15rem]">
            {recipe.title}
          </h2>
          <p className="text-ink-muted mx-auto mt-3 max-w-3xl text-sm leading-7 sm:text-base">
            {recipe.subtitle}
          </p>
        </header>

        {/* 4-column summary stats strip */}
        <dl className="border-olive-dark/18 bg-olive/[0.09] mt-8 grid grid-cols-1 rounded-xl border sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="border-olive-dark/15 flex flex-col items-center px-5 py-4 text-center not-last:border-b sm:odd:border-e sm:nth-[3]:border-b-0 lg:border-b-0 lg:not-last:border-e"
            >
              <dt className="text-olive-dark flex items-center gap-2 text-sm font-bold sm:text-[15px]">
                {item.icon}
                <span>{item.label}</span>
              </dt>
              <dd className="text-ink/85 mt-1.5 text-xs leading-6 sm:text-sm">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Two-column body: steps (right) + photo placeholder & tip (left) */}
        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h3 className="font-display text-ink text-2xl sm:text-[1.75rem]">
              مراحل پخت
            </h3>

            <ol className="mt-6 space-y-6">
              {recipe.steps.map((step, idx) => (
                <li key={step.title} className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="bg-olive-dark text-cream mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-medium"
                  >
                    {PERSIAN_DIGITS[idx] ?? idx + 1}
                  </span>
                  <div className="min-w-0">
                    <h4 className="text-ink text-base font-bold sm:text-lg">
                      {step.title}
                    </h4>
                    <p className="text-ink/85 mt-1 text-sm leading-7 sm:text-[15px]">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="lg:col-span-5">
            <ImageSlot
              src={recipe.image}
              alt="تصویر برنج پخته‌شده حسن صباح"
              label="جای تصویر برنج پخته‌شده"
              className="aspect-[4/3] w-full rounded-2xl"
            />

            <div className="border-olive-dark/18 bg-olive/[0.09] mt-6 rounded-xl border p-5 sm:p-6">
              <div className="text-olive-dark flex items-center gap-2">
                <IconBulb />
                <h3 className="text-ink text-base font-bold sm:text-lg">
                  نکته حسن صباح
                </h3>
              </div>
              <p className="text-ink/85 mt-2.5 text-sm leading-7 sm:text-[15px]">
                {recipe.tip}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
