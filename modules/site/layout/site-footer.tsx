import Image from "next/image";
import Link from "next/link";

import { NAV_ITEMS } from "./nav";
import { SiteBrand } from "./site-brand";

/**
 * Site footer / closing band.
 *
 * Layout is RTL: the brand sits at the inline start, quick links and contact
 * follow. The band is painted straight onto the olive paper texture
 * (`/backgrounds/footer/main-foot-bg.webp`) so it reads as one dark closing
 * surface instead of fighting the sand background above it.
 */

const CONTACT = {
  title: "ارتباط با ما",
  place: "الموت، قزوین — ایران",
  cta: { label: "ارسال پیام", href: "/contact" },
};

export function SiteFooter() {
  return (
    <footer className="relative">
      <div className="relative overflow-hidden bg-olive-dark text-cream">
        <Image
          src="/backgrounds/footer/main-foot-bg.webp"
          alt=""
          fill
          sizes="100vw"
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          className="pointer-events-none object-cover object-center"
        />
        <div className="relative mx-auto max-w-7xl px-6 pt-12 pb-8 md:px-10 md:pt-14 md:pb-10">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr] md:gap-8">
            <div>
              <SiteBrand tone="cream" />
              <p className="text-cream/75 mt-5 max-w-sm text-sm leading-7">
                برنجی که در دامنه‌های سرسبز الموت، با عشق و تلاش کشاورزان پرورش
                می‌یابد تا سفره‌ها را با عطر و طعم اصیل ایرانی مزین کند.
              </p>
            </div>

            <nav aria-label="دسترسی سریع">
              <h2 className="text-gold text-sm font-semibold tracking-wide">
                دسترسی سریع
              </h2>
              <ul className="mt-4 space-y-2.5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-cream/75 hover:text-cream text-sm transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-gold text-sm font-semibold tracking-wide">
                {CONTACT.title}
              </h2>
              <p className="text-cream/75 mt-4 text-sm">{CONTACT.place}</p>
              <Link
                href={CONTACT.cta.href}
                className="border-cream/30 text-cream hover:bg-cream/10 mt-5 inline-flex items-center gap-2 rounded-full border px-5 py-2 text-xs font-medium transition-colors duration-200"
              >
                {CONTACT.cta.label}
              </Link>
            </div>
          </div>

          <div className="border-cream/15 text-cream/60 mt-10 flex flex-col items-center gap-3 border-t pt-6 text-xs md:mt-12 md:flex-row md:justify-between">
            <p>© ۱۴۰۵ حسن صباح — تمامی حقوق محفوظ است.</p>
            <p>دست‌چین و بسته‌بندی‌شده در ایران</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
