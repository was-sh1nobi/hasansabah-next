import type { Metadata } from "next";
import Image from "next/image";

import { FaqClient } from "@/modules/site/faq/faq.client";
import {
  HomepageDivider,
  HomepageOrnament,
} from "@/modules/site/home/homepage.divider";

export const metadata: Metadata = {
  title: "سوالات متداول | برنج حسن صباح",
  description:
    "پاسخ به پرسش‌های رایج درباره برنج ایرانی حسن صباح، انواع برنج، نحوه سفارش، ارسال، خرید عمده و نگهداری.",
};

// Add full-width hero image path here later (left subject kept, right fades out via mask).
const FAQ_HERO_IMAGE: string | undefined = undefined;

const HERO_MASK_STYLE = {
  maskImage:
    "linear-gradient(to right, #000 0%, #000 44%, rgba(0,0,0,0.55) 58%, transparent 78%), linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
  WebkitMaskImage:
    "linear-gradient(to right, #000 0%, #000 44%, rgba(0,0,0,0.55) 58%, transparent 78%), linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
} as const;

export default function FaqPage() {
  return (
    <main className="text-ink" dir="rtl" lang="fa">
      <section
        aria-labelledby="faq-hero-title"
        className="relative flex min-h-[300px] w-full items-center overflow-hidden sm:min-h-[340px] lg:min-h-[390px]"
      >
        {FAQ_HERO_IMAGE ? (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={HERO_MASK_STYLE}
            >
              <Image
                src={FAQ_HERO_IMAGE}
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
                جای تصویر هدر سوالات متداول
              </span>
              <span className="border-olive/50 absolute end-3 bottom-3 size-5 border-e border-b" />
            </div>
          </div>
        )}

        <div className="relative mx-auto w-full max-w-6xl px-5 pt-28 pb-8 sm:px-8 md:pt-32 md:pb-10">
          <div className="me-auto w-full text-center md:w-[50%]">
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

            <div
              aria-hidden="true"
              className="text-olive-dark/55 mt-1.5 flex justify-center"
            >
              <HomepageOrnament />
            </div>

            <h1
              id="faq-hero-title"
              className="font-display mt-2 text-5xl leading-[1.15] sm:text-6xl lg:text-[4.25rem]"
            >
              سوالات متداول
            </h1>

            <p className="text-ink/85 mt-3 text-base leading-8 sm:text-lg md:text-xl">
              پاسخ به پرسش‌های رایج درباره برنج حسن صباح
            </p>
          </div>
        </div>
      </section>

      <FaqClient />

      <div className="mx-auto max-w-6xl px-5 pb-12 sm:px-8 md:pb-16">
        <HomepageDivider lineClass="flex-1" />
      </div>
    </main>
  );
}
