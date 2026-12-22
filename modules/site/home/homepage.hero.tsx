import Image from "next/image";

import { HomepageCta } from "./homepage.cta";

/**
 * Homepage hero: brand message aligned to the inline start (right in RTL).
 *
 * The hero photo sits on its own layer above the global paper background and
 * fades out towards the bottom so the story band below blends into the
 * texture instead of meeting a hard edge.
 * Product photography (rice bag, leaves) is intentionally not included yet.
 */
export function HomepageHero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_65%,transparent)]"
      >
        <Image
          src="/backgrounds/homepage/hero.bg.webp"
          alt=""
          fill
          sizes="max(100vw, 180svh)"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="object-cover object-[20%_center] md:object-center"
        />
        <div className="absolute inset-0 bg-cream/40 lg:bg-cream/20" />
        {/* Soft wash to keep the dark text readable over the photo */}
        <div className="from-cream/75 via-cream/25 lg:from-cream/55 absolute inset-0 bg-gradient-to-l to-transparent lg:via-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 pt-32 pb-20 md:px-10 md:pt-36">
        <div className="text-ink me-auto max-w-2xl">
          <div className="flex items-center gap-4 text-sm tracking-[0.2em] md:text-base">
            <span className="bg-olive-dark/50 h-px w-12 md:w-20" />
            <span>برنج اصل ایرانی</span>
            <span className="bg-olive-dark/50 h-px w-12 md:w-20" />
          </div>

          <h1 className="font-display mt-6 text-7xl leading-[1.05] md:text-8xl lg:text-9xl">
            حسن صباح
          </h1>

          <p className="text-ink/85 mt-5 text-xl md:mt-7 md:text-2xl">
            عطر اصالت، در هر دانه
          </p>

          <p className="text-ink/85 mt-6 max-w-lg text-base leading-8 md:mt-8 md:text-lg md:leading-9">
            از شالیزارهای دامنه‌های الموت تا سفره خانه شما؛ حسن صباح، برنج
            ایرانی با عطر و طعمی آشناست. حاصل زحمت کشاورزانی که فصل به فصل با
            زمین همراه‌اند، برای ناهارهای ساده خانه و مهمانی‌هایی که به یاد
            می‌مانند.
          </p>

          <div className="mt-10 md:mt-12">
            <HomepageCta />
          </div>
        </div>
      </div>
    </section>
  );
}
