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

const FAQ_HERO_IMAGE = "/images/heritage/faq-hero.webp";

export default function FaqPage() {
  return (
    <main className="text-ink" dir="rtl" lang="fa">
      <section
        aria-labelledby="faq-hero-title"
        className="relative flex min-h-[300px] w-full items-center overflow-hidden sm:min-h-[340px] lg:min-h-[390px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <Image
            src={FAQ_HERO_IMAGE}
            alt=""
            width={1536}
            height={504}
            loading="eager"
            sizes="100vw"
            className="absolute bottom-0 left-0 h-auto max-h-full w-auto max-w-full border-none outline-none [mask-image:linear-gradient(to_right,#000_60%,transparent)]"
          />
        </div>
        <div
          aria-hidden="true"
          className="from-cream/85 via-cream/55 pointer-events-none absolute inset-0 bg-gradient-to-l to-transparent md:hidden"
        />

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
