"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/modules/shared/utils/cn";

import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  type FaqCategoryId,
  type FaqIconName,
} from "./faq.data";

// Add image path here when the farmer-in-field sketch for the sidebar is ready.
const SIDEBAR_SKETCH: string | undefined = undefined;

function FaqIcon({ name, className }: { name: FaqIconName; className?: string }) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className: cn("size-5 shrink-0", className),
  };

  switch (name) {
    case "grid":
      return (
        <svg {...props}>
          <rect x="4" y="4" width="6.5" height="6.5" rx="1" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1" />
        </svg>
      );
    case "wheat":
      return (
        <svg {...props}>
          <path d="M12 21V5" />
          <path d="M12 7c-2.5 0-4-1.5-4-3.5 2.5 0 4 1.5 4 3.5Z" />
          <path d="M12 7c2.5 0 4-1.5 4-3.5-2.5 0-4 1.5-4 3.5Z" />
          <path d="M12 12c-2.8 0-4.5-1.5-4.5-3.5 2.8 0 4.5 1.5 4.5 3.5Z" />
          <path d="M12 12c2.8 0 4.5-1.5 4.5-3.5-2.8 0-4.5 1.5-4.5 3.5Z" />
          <path d="M12 17c-2.5 0-4-1.4-4-3.2 2.5 0 4 1.4 4 3.2Z" />
          <path d="M12 17c2.5 0 4-1.4 4-3.2-2.5 0-4 1.4-4 3.2Z" />
        </svg>
      );
    case "box":
      return (
        <svg {...props}>
          <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" />
          <path d="M4 7.5 12 12l8-4.5M12 12v9" />
        </svg>
      );
    case "handshake":
      return (
        <svg {...props}>
          <path d="M3 11.5 7.5 7h4l2 2h3.5L21 12.5" />
          <path d="m7 14 3.5 3.5a1.5 1.5 0 0 0 2.1 0l5.4-5.4" />
          <path d="M3 11.5 7 15.5" />
        </svg>
      );
    case "pot":
      return (
        <svg {...props}>
          <path d="M4 10h16" />
          <path d="M6 10v7a2.5 2.5 0 0 0 2.5 2.5h7A2.5 2.5 0 0 0 18 17v-7" />
          <path d="M9.5 6.5h5M12 4.5v2" />
        </svg>
      );
    case "info":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 16v-4.5M12 8h.01" />
        </svg>
      );
    case "bowl":
      return (
        <svg {...props}>
          <path d="M4 12h16a8 8 0 0 1-16 0Z" />
          <path d="M7 12c0-2.5 2.2-4.5 5-4.5s5 2 5 4.5" />
          <path d="M9 19.5h6" />
        </svg>
      );
    case "cart":
      return (
        <svg {...props}>
          <path d="M3 5h2.5l2 10h10.5l2-7H6.5" />
          <circle cx="9.5" cy="19" r="1.2" />
          <circle cx="16.5" cy="19" r="1.2" />
        </svg>
      );
    case "truck":
      return (
        <svg {...props}>
          <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" />
          <circle cx="7.5" cy="17.5" r="1.5" />
          <circle cx="17.5" cy="17.5" r="1.5" />
        </svg>
      );
    case "boxes":
      return (
        <svg {...props}>
          <rect x="8" y="4" width="8" height="7" rx="1" />
          <rect x="3.5" y="12.5" width="8" height="7" rx="1" />
          <rect x="12.5" y="12.5" width="8" height="7" rx="1" />
        </svg>
      );
    case "jar":
      return (
        <svg {...props}>
          <path d="M8 4h8v2.5H8z" />
          <rect x="6" y="6.5" width="12" height="13.5" rx="2.5" />
          <path d="M9.5 11.5h5v4h-5z" />
        </svg>
      );
  }
}

export function FaqClient() {
  const [category, setCategory] = useState<FaqCategoryId>("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const normalized = query.trim().toLowerCase();
  const visibleItems = FAQ_ITEMS.filter((item) => {
    if (category !== "all" && item.category !== category) return false;
    if (!normalized) return true;
    return (
      item.question.toLowerCase().includes(normalized) ||
      item.answer.toLowerCase().includes(normalized)
    );
  });

  function selectCategory(next: FaqCategoryId) {
    setCategory(next);
    const first = FAQ_ITEMS.find(
      (item) => next === "all" || item.category === next,
    );
    setOpenId(first?.id ?? null);
  }

  return (
    <div className="mx-auto max-w-6xl px-5 pb-12 sm:px-8 md:pb-16">
      {/* Ornamental search bar */}
      <div className="mx-auto -mt-2 mb-10 max-w-xl md:mb-12">
        <div className="border-olive-dark/45 focus-within:border-olive-dark rounded-2xl border bg-transparent p-1 transition-colors">
          <label className="border-olive-dark/25 flex items-center gap-3 rounded-xl border px-4 py-2.5">
            <span className="sr-only">جستجو در سوالات متداول</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجوی سوال یا موضوع مورد نظر..."
              className="text-ink placeholder:text-ink-muted w-full min-w-0 bg-transparent text-sm outline-none sm:text-base [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="پاک کردن جستجو"
                className="text-ink-muted hover:text-ink cursor-pointer text-xs transition-colors"
              >
                پاک
              </button>
            )}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="text-olive-dark size-5 shrink-0"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </label>
        </div>
      </div>

      {/* Main RTL 2-column grid: accordion on right (col 1), categories on left (col 2) */}
      <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_272px] lg:gap-8">
        {/* Right column: FAQ accordion */}
        <section aria-label="فهرست سوالات متداول" className="min-w-0">
          {visibleItems.length > 0 ? (
            <div className="space-y-3">
              {visibleItems.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const btnId = `faq-btn-${item.id}`;

                return (
                  <article
                    key={item.id}
                    className={cn(
                      "overflow-hidden rounded-xl border transition-colors",
                      isOpen
                        ? "border-olive-dark/30 bg-cream/45 shadow-[0_10px_24px_-18px_rgba(44,53,32,0.5)]"
                        : "border-olive-dark/20 bg-cream/35 hover:bg-cream/55",
                    )}
                  >
                    <h2 className="m-0">
                      <button
                        id={btnId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        className={cn(
                          "focus-visible:ring-olive-dark/50 flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-start transition-colors focus-visible:ring-2 focus-visible:outline-none sm:px-5 sm:py-4",
                          isOpen
                            ? "bg-olive-dark text-cream"
                            : "text-ink bg-transparent",
                        )}
                      >
                        <span className="flex min-w-0 items-center gap-3.5">
                          <FaqIcon
                            name={item.icon}
                            className={
                              isOpen ? "text-gold" : "text-olive-dark/85"
                            }
                          />
                          <span
                            aria-hidden="true"
                            className={cn(
                              "h-5 w-px shrink-0",
                              isOpen ? "bg-cream/25" : "bg-olive-dark/20",
                            )}
                          />
                          <span className="text-sm font-bold leading-7 sm:text-base lg:text-[17px]">
                            {item.question}
                          </span>
                        </span>

                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className={cn(
                            "size-5 shrink-0 transition-transform duration-200",
                            isOpen ? "rotate-180 text-cream" : "text-ink/75",
                          )}
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>
                    </h2>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        className="text-ink/85 px-5 py-4 text-sm leading-8 sm:px-6 sm:text-[15px]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="border-olive-dark/25 bg-cream/35 rounded-xl border px-6 py-10 text-center">
              <p className="text-ink text-base font-medium">
                سوالی مطابق جستجوی شما پیدا نشد.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  selectCategory("all");
                }}
                className="bg-olive-dark text-cream hover:bg-olive mt-4 cursor-pointer rounded-full px-6 py-2 text-sm font-medium transition-colors"
              >
                نمایش همه سوالات
              </button>
            </div>
          )}
        </section>

        {/* Left column (in RTL): Category sidebar */}
        <aside
          aria-label="دسته‌بندی سوالات"
          className="border-olive-dark/45 bg-cream/30 order-first rounded-2xl border p-1.5 shadow-[0_12px_28px_-22px_rgba(44,53,32,0.5)] lg:order-none"
        >
          <div className="border-olive-dark/25 rounded-xl border p-4">
            <div className="border-olive-dark/20 mb-3 flex items-center gap-2.5 border-b pb-3">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                aria-hidden="true"
                className="text-olive-dark size-5 shrink-0"
              >
                <path d="M12 3 14.5 9.5 21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z" />
              </svg>
              <h2 className="text-ink text-base font-bold sm:text-lg">
                دسته‌بندی سوالات
              </h2>
            </div>

            <nav aria-label="فیلتر دسته‌بندی سوالات">
              <ul className="divide-olive-dark/12 flex flex-col divide-y">
                {FAQ_CATEGORIES.map((cat) => {
                  const active = cat.id === category;
                  return (
                    <li key={cat.id} className="py-1 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => selectCategory(cat.id)}
                        className={cn(
                          "focus-visible:ring-olive-dark/50 flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none sm:text-[15px]",
                          active
                            ? "bg-olive-dark text-cream"
                            : "text-ink/85 hover:bg-olive/12 hover:text-ink",
                        )}
                      >
                        <FaqIcon
                          name={cat.icon}
                          className={cn(
                            "size-[18px]",
                            active ? "text-cream" : "text-olive-dark/80",
                          )}
                        />
                        <span>{cat.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Bottom sidebar sketch slot */}
            <div className="mt-5 hidden lg:block">
              {SIDEBAR_SKETCH ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
                  <Image
                    src={SIDEBAR_SKETCH}
                    alt="کشاورز در شالیزار برنج الموت"
                    fill
                    sizes="240px"
                    className="object-contain object-bottom"
                  />
                </div>
              ) : (
                <div
                  role="img"
                  aria-label="جای تصویر کشاورز در شالیزار"
                  className="border-olive/30 bg-cream/20 text-ink-muted relative flex aspect-[4/3] w-full items-center justify-center rounded-lg border border-dashed px-3 text-center"
                >
                  <span
                    aria-hidden="true"
                    className="border-olive/50 absolute start-2 top-2 size-3.5 border-s border-t"
                  />
                  <span className="text-xs">جای تصویر شالیزار</span>
                  <span
                    aria-hidden="true"
                    className="border-olive/50 absolute end-2 bottom-2 size-3.5 border-e border-b"
                  />
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
