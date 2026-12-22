import Image from "next/image";

import { cn } from "@/modules/shared/utils/cn";

type Feature = {
  title: string;
  subtitle: string;
  image: string;
  imageClass: string;
};

// RTL reading order places third.webp on the right and first.webp on the left.
const FEATURES: Feature[] = [
  {
    title: "کیفیت ممتاز",
    subtitle: "از دل طبیعت",
    image: "third.webp",
    imageClass: "max-w-64 lg:max-w-72",
  },
  {
    title: "مزرعه‌های کوهستانی",
    subtitle: "در دامنه‌های الموت",
    image: "second.webp",
    imageClass: "max-w-80 lg:max-w-96",
  },
  {
    title: "بدون مواد افزودنی",
    subtitle: "طبیعی و سالم",
    image: "first.webp",
    imageClass: "max-w-64 lg:max-w-72",
  },
];

export function HomepageFeatures() {
  return (
    <section aria-label="ویژگی‌های برنج حسن صباح" className="text-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-8 md:py-20 lg:py-24">
        <ul className="grid gap-y-10 md:grid-cols-3 md:gap-y-0">
          {FEATURES.map((feature) => (
            <li
              key={feature.image}
              className="border-olive-dark/20 flex flex-col items-center px-4 pb-10 text-center not-last:border-b last:pb-0 md:py-2 md:not-last:border-e md:not-last:border-b-0 lg:px-6"
            >
              <div className="flex h-36 w-full items-center justify-center lg:h-44">
                <Image
                  src={`/imgasico/${feature.image}`}
                  alt=""
                  width={1774}
                  height={887}
                  sizes={feature.image === "second.webp" ? "(min-width: 1024px) 384px, 320px" : "(min-width: 1024px) 288px, 256px"}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  className={cn(
                    "h-full w-full object-contain",
                    feature.imageClass,
                  )}
                />
              </div>
              <h2 className="font-display mt-6 text-3xl leading-relaxed md:text-[2rem] lg:text-[2.75rem]">
                {feature.title}
              </h2>
              <p className="mt-3 text-xl leading-relaxed md:text-lg lg:mt-4 lg:text-3xl">
                {feature.subtitle}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
