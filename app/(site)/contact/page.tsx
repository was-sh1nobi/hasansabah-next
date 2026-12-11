import type { Metadata } from "next";
import Image from "next/image";

import { ContactForm } from "@/modules/site/contact/contact.form";
import {
  HomepageDivider,
  HomepageOrnament,
} from "@/modules/site/home/homepage.divider";

export const metadata: Metadata = {
  title: "تماس با ما | برنج حسن صباح",
  description:
    "ارتباط با دفتر مرکزی برند برنج حسن صباح در الموت قزوین؛ ثبت سؤال، پیشنهاد، مشاوره خرید و سفارش عمده.",
};

// Add image paths here when the hero photo and sidebar mountain sketch are ready.
const CONTACT_HERO_IMAGE: string | undefined = undefined;
const CONTACT_INFO_SKETCH: string | undefined = undefined;

const HERO_MASK_STYLE = {
  maskImage:
    "linear-gradient(to right, #000 0%, #000 44%, rgba(0,0,0,0.55) 58%, transparent 78%), linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
  WebkitMaskImage:
    "linear-gradient(to right, #000 0%, #000 44%, rgba(0,0,0,0.55) 58%, transparent 78%), linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
} as const;

export default function ContactPage() {
  return (
    <main className="text-ink" dir="rtl" lang="fa">
      {/* Hero */}
      <section
        aria-labelledby="contact-hero-title"
        className="relative flex min-h-[300px] w-full items-center overflow-hidden sm:min-h-[340px] lg:min-h-[390px]"
      >
        {CONTACT_HERO_IMAGE ? (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={HERO_MASK_STYLE}
            >
              <Image
                src={CONTACT_HERO_IMAGE}
                alt=""
                fill
                loading="eager"
                sizes="100vw"
                className="object-cover object-[left_bottom]"
              />
            </div>
            <div
              aria-hidden="true"
              className="from-cream/85 via-cream/55 pointer-events-none absolute inset-0 bg-gradient-to-l to-transparent md:hidden"
            />
          </>
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-[46%] items-end px-6 pt-28 pb-6 md:flex lg:px-10"
          >
            <div className="border-olive/30 bg-cream/20 text-ink-muted relative flex h-full w-full items-center justify-center rounded-2xl border border-dashed text-center">
              <span className="border-olive/50 absolute start-3 top-3 size-5 border-s border-t" />
              <span className="text-xs sm:text-sm">
                جای تصویر هدر تماس با ما
              </span>
              <span className="border-olive/50 absolute end-3 bottom-3 size-5 border-e border-b" />
            </div>
          </div>
        )}

        <div className="relative mx-auto w-full max-w-6xl px-5 pt-28 pb-8 sm:px-8 md:pt-32 md:pb-10">
          <div className="me-auto w-full text-center md:w-[50%]">
            <div
              aria-hidden="true"
              className="text-olive-dark/55 mb-1 flex justify-center"
            >
              <HomepageOrnament />
            </div>

            <div className="text-ink/75 flex items-center justify-center gap-3 text-xs font-medium tracking-[0.22em] uppercase">
              <span
                aria-hidden="true"
                className="bg-olive-dark/35 h-px w-10 sm:w-14"
              />
              <span dir="ltr">HASAN SABAH</span>
              <span
                aria-hidden="true"
                className="bg-olive-dark/35 h-px w-10 sm:w-14"
              />
            </div>

            <h1
              id="contact-hero-title"
              className="font-display mt-2 text-5xl leading-[1.15] sm:text-6xl lg:text-[4.25rem]"
            >
              تماس با ما
            </h1>

            <p className="text-ink/85 mt-3 text-base leading-8 sm:text-lg">
              در مسیر کیفیت و اعتماد، همیشه آمادهٔ شنیدن صدای شما هستیم.
            </p>

            <HomepageDivider className="mt-4" lineClass="w-16 sm:w-24" />
          </div>
        </div>
      </section>

      {/* Main RTL 2-column grid: form on right (col 1), contact info on left (col 2) */}
      <div className="mx-auto max-w-6xl px-5 pb-14 sm:px-8 md:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-[minmax(0,1fr)_310px] lg:gap-8">
          <ContactForm />

          <aside
            aria-label="اطلاعات تماس حسن صباح"
            className="border-olive-dark/45 bg-cream/25 flex flex-col rounded-2xl border p-1.5 shadow-[0_14px_34px_-24px_rgba(44,53,32,0.5)]"
          >
            <div className="border-olive-dark/25 flex flex-1 flex-col justify-between rounded-xl border px-5 py-6">
              <ul className="divide-olive-dark/18 divide-y">
                <li className="flex items-start gap-3.5 pb-5">
                  <span
                    aria-hidden="true"
                    className="border-olive-dark/60 text-olive-dark mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-4"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-ink text-base font-bold">تلفن تماس</h2>
                    <a
                      href="tel:02833456789"
                      dir="ltr"
                      className="text-ink/85 hover:text-olive-dark mt-1 inline-block text-sm font-medium transition-colors sm:text-[15px]"
                    >
                      ۰۲۸ - ۳۳۴۵ ۶۷۸۹
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5 py-5">
                  <span
                    aria-hidden="true"
                    className="text-olive-dark mt-0.5 flex size-9 shrink-0 items-center justify-center"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-6"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-ink text-base font-bold">ایمیل</h2>
                    <a
                      href="mailto:info@hasansabah.ir"
                      dir="ltr"
                      className="text-ink/85 hover:text-olive-dark mt-1 inline-block text-sm font-medium break-all transition-colors sm:text-[15px]"
                    >
                      info@hasansabah.ir
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5 pt-5">
                  <span
                    aria-hidden="true"
                    className="text-olive-dark mt-0.5 flex size-9 shrink-0 items-center justify-center"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-6"
                    >
                      <path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 1 1 13 0c0 5.2-6.5 11-6.5 11Z" />
                      <circle cx="12" cy="10" r="2.3" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-ink text-base font-bold">آدرس</h2>
                    <p className="text-ink/85 mt-1 text-sm leading-6 sm:text-[15px]">
                      قزوین، منطقه الموت
                      <br />
                      دفتر مرکزی برند حسن صباح
                    </p>
                  </div>
                </li>
              </ul>

              {/* Bottom mountain sketch slot */}
              <div className="mt-6">
                {CONTACT_INFO_SKETCH ? (
                  <div className="relative aspect-[16/7] w-full overflow-hidden rounded-lg">
                    <Image
                      src={CONTACT_INFO_SKETCH}
                      alt="طراحی کوهستان الموت"
                      fill
                      sizes="280px"
                      className="object-contain object-bottom"
                    />
                  </div>
                ) : (
                  <div
                    role="img"
                    aria-label="جای تصویر کوهستان الموت"
                    className="border-olive/30 bg-cream/20 text-ink-muted relative flex aspect-[16/7] w-full items-center justify-center rounded-lg border border-dashed px-3 text-center"
                  >
                    <span
                      aria-hidden="true"
                      className="border-olive/50 absolute start-2 top-2 size-3.5 border-s border-t"
                    />
                    <span className="text-xs">جای تصویر کوهستان الموت</span>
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

        {/* Bottom 3-column trust highlights */}
        <ul
          aria-label="مزایای پشتیبانی حسن صباح"
          className="mt-10 grid grid-cols-1 gap-y-6 md:mt-14 md:grid-cols-3 md:gap-y-0"
        >
          <li className="border-olive-dark/20 flex items-center justify-center gap-3.5 pb-6 not-last:border-b md:px-6 md:py-2 md:not-last:border-e md:not-last:border-b-0">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="text-olive-dark size-8 shrink-0"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            <div>
              <h3 className="text-ink text-base font-bold sm:text-lg">
                پاسخگویی سریع
              </h3>
              <p className="text-ink-muted text-xs sm:text-sm">
                در کوتاه‌ترین زمان
              </p>
            </div>
          </li>

          <li className="border-olive-dark/20 flex items-center justify-center gap-3.5 pb-6 not-last:border-b md:px-6 md:py-2 md:not-last:border-e md:not-last:border-b-0">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="text-olive-dark size-8 shrink-0"
            >
              <path d="M4 13a8 8 0 1 1 16 0" />
              <rect x="3" y="13" width="3.5" height="5.5" rx="1.5" />
              <rect x="17.5" y="13" width="3.5" height="5.5" rx="1.5" />
              <path d="M19 18.5a3 3 0 0 1-3 3h-3" />
            </svg>
            <div>
              <h3 className="text-ink text-base font-bold sm:text-lg">
                مشاوره تخصصی
              </h3>
              <p className="text-ink-muted text-xs sm:text-sm">
                راهنمایی در انتخاب بهترین برنج
              </p>
            </div>
          </li>

          <li className="flex items-center justify-center gap-3.5 md:px-6 md:py-2">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="text-olive-dark size-8 shrink-0"
            >
              <path d="M3 11.5 7.5 7h4l2 2h3.5L21 12.5" />
              <path d="m7 14 3.5 3.5a1.5 1.5 0 0 0 2.1 0l5.4-5.4" />
              <path d="M3 11.5 7 15.5" />
            </svg>
            <div>
              <h3 className="text-ink text-base font-bold sm:text-lg">
                همراهی خرید عمده
              </h3>
              <p className="text-ink-muted text-xs sm:text-sm">
                پشتیبانی ویژه برای همکاران
              </p>
            </div>
          </li>
        </ul>
      </div>
    </main>
  );
}
