import { HomepageOrnament } from "@/modules/site/home/homepage.divider";

import { ShopImage } from "./shop.image";

type Props = { image?: string };

export function ShopHero({ image }: Props) {
  return (
    <section
      className="grid grid-cols-1 items-center gap-6 sm:grid-cols-[1.15fr_1fr] sm:gap-x-12 sm:gap-y-0"
      aria-labelledby="shop-title"
    >
      <div>
        <h1
          id="shop-title"
          className="font-display text-[40px] leading-[1.35] sm:text-[clamp(40px,5.4vw,80px)]"
        >
          دکان برنج حسن صباح
        </h1>
        <p className="mt-2 text-lg leading-[1.8] sm:mt-4 sm:text-[clamp(18px,2vw,26px)]">
          برنج اصیل، برای سفره خانه شما
        </p>
      </div>
      <ShopImage src={image} alt="دکان برنج حسن صباح" variant="hero" />
      <div
        className="text-olive/55 col-span-full mt-0 mb-2 flex items-center gap-4 sm:mt-6 sm:mb-8"
        aria-hidden="true"
      >
        <span className="h-px flex-1 bg-current" />
        <HomepageOrnament />
        <span className="h-px flex-1 bg-current" />
      </div>
    </section>
  );
}
