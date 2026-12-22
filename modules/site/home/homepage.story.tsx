import Image from "next/image";
import Link from "next/link";

import { HomepageOrnament } from "./homepage.divider";

/**
 * "داستان ما" — brand story band directly under the hero.
 *
 * RTL split: the copy sits at the inline start (right), the torn-edge field
 * illustration fills the inline end (left). The section stays transparent so
 * the global paper background shows through; the illustration keeps its
 * irregular paper edge, so it is never cropped.
 */

const STORY_IMAGE = "/side-pics/about-pp.webp";

export function HomepageStory() {
  return (
    <section className="text-ink relative">
      {/* Hairline with the ornament centred on it, matching the reference */}
      <div className="text-ink/40 flex items-center justify-center gap-4 py-5 md:py-7">
        <span aria-hidden="true" className="h-px flex-1 bg-current" />
        <HomepageOrnament />
        <span aria-hidden="true" className="h-px flex-1 bg-current" />
      </div>

      <div className="grid lg:grid-cols-2">
        <div className="order-2 flex items-center px-6 py-14 md:px-10 md:py-20 lg:order-1 lg:px-14">
          <div className="mx-auto w-full max-w-xl">
            <div className="flex items-center justify-center gap-4 md:gap-6">
              <span
                aria-hidden="true"
                className="bg-olive-dark/40 h-px w-12 md:w-20"
              />
              <h2 className="font-display text-4xl md:text-5xl">داستان ما</h2>
              <span
                aria-hidden="true"
                className="bg-olive-dark/40 h-px w-12 md:w-20"
              />
            </div>

            <p className="text-ink/80 mt-7 text-base leading-8 md:mt-9 md:text-lg md:leading-9">
              حسن صباح، نامی است آشنا در دل تاریخ و طب ایران. برنجی که در
              دامنه‌های سرسبز الموت، با عشق و تلاش کشاورزان پرورش می‌یابد تا
              سفره‌ها را با عطر و طعم اصیل ایرانی مزین کند.
            </p>

            <div className="mt-8 flex justify-end md:mt-10">
              <Link
                href="/about"
                className="group text-ink hover:text-ink-muted inline-flex items-center gap-2 text-sm font-medium transition-colors duration-200 md:text-base"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                >
                  <path d="m14 6-6 6 6 6" />
                </svg>
                <span>بیشتر بدانید</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="order-1 flex items-center justify-center px-6 pt-10 sm:pt-14 lg:order-2 lg:px-10 lg:py-16">
          <Image
            src={STORY_IMAGE}
            alt="کشاورزان در شالیزارهای الموت با قلعه الموت در پس‌زمینه"
            width={1536}
            height={1024}
            sizes="(min-width: 1504px) 672px, (min-width: 1024px) calc(50vw - 80px), (min-width: 640px) 512px, min(448px, calc(100vw - 48px))"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            className="h-auto w-full max-w-md drop-shadow-[0_16px_28px_rgba(44,53,32,0.16)] sm:max-w-lg lg:max-w-2xl"
          />
        </div>
      </div>
    </section>
  );
}
