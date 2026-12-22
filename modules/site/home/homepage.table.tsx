import Image from "next/image";

import { HomepageCta } from "./homepage.cta";

export function HomepageTable() {
  return (
    <section className="text-ink">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
        <div className="-mx-6 flex items-center justify-center md:-mx-10 lg:me-0">
          <Image
            src="/side-pics/under-about.webp"
            alt="سفره ایرانی برای لحظه‌های دور هم بودن"
            width={1568}
            height={1003}
            sizes="(min-width: 1440px) 782px, (min-width: 1024px) 57vw, 100vw"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            className="h-auto w-full"
          />
        </div>
        <div className="max-w-xl">
          <p className="text-ink-muted text-sm font-medium">
            برای لحظه‌های دور هم بودن
          </p>
          <h2 className="font-display mt-4 text-4xl leading-tight md:text-5xl">
            عطر خانه، طعم با هم بودن
          </h2>
          <p className="text-ink/75 mt-6 text-base leading-8 md:text-lg md:leading-9">
            از ناهار ساده خانوادگی تا سفره رنگین مهمانی، برنج بخشی از خاطره‌های
            ماست. حسن صباح همراه این لحظه‌هاست؛ با طعمی آشنا برای سفره‌هایی که
            با مهر چیده می‌شوند.
          </p>
          <div className="mt-8">
            <HomepageCta />
          </div>
        </div>
      </div>
    </section>
  );
}
