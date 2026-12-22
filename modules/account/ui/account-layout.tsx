import type { ReactNode } from "react";

import { styles } from "./account.styles";

const benefits = [
  {
    title: "خریدی امن و مطمئن",
    description: "با حفظ کامل اطلاعات شما",
    icon: "M12 22c5-2 8-5.5 8-11V5l-8-3-8 3v6c0 5.5 3 9 8 11Z M8.5 12l2.5 2.5 4.5-5",
  },
  {
    title: "دسترسی به سفارش‌ها",
    description: "مشاهده و پیگیری تاریخچه خرید",
    icon: "m12 2 10 5v10l-10 5-10-5V7l10-5Z M2 7l10 5 10-5 M12 12v10 M7 4.5l10 5V14",
  },
  {
    title: "خرید سریع‌تر",
    description: "ثبت سفارش آسان و بدون تکرار اطلاعات",
    icon: "M13 2 4 14h7l-1 8 10-12h-7l1-8Z",
  },
];

export function AccountLayout({ children }: { children: ReactNode }) {
  return (
    <main className="relative isolate min-h-svh overflow-hidden px-4 pt-27 pb-9 sm:px-8">
      <div aria-hidden="true" className={styles.landscape} />

      <div className="mx-auto max-w-[69rem]">
        <div className="flex w-fit flex-col items-center text-center">
          <p className="flex items-center gap-3 text-sm font-medium md:gap-4 md:text-base">
            <span aria-hidden="true" className="h-px w-8 bg-current md:w-10" />
            برنج اصل ایرانی
            <span aria-hidden="true" className="h-px w-8 bg-current md:w-10" />
          </p>
          <p className="font-display mt-1 text-[clamp(3rem,6vw,5.25rem)] leading-none">
            حسن صباح
          </p>
          <p className="mt-1 text-sm md:text-base">عطر اصالت، در هر دانه</p>
        </div>

        <div className="mx-auto mt-14 grid max-w-[34rem] items-center gap-10 lg:me-auto lg:ms-[7%] lg:max-w-[56rem] lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-[4.5rem]">
          {children}

          <aside aria-label="مزایای حساب کاربری" className={`${styles.frame} ${styles.benefits} px-6 pt-3 pb-5 sm:px-7`}>
            <div aria-hidden="true" className={styles.castle} />
            <ul className="divide-y divide-[#70512e]/40">
              {benefits.map(({ title, description, icon }) => (
                <li key={title} className="flex items-center justify-between gap-3 py-2.5">
                  <div>
                    <p className="font-bold">{title}</p>
                    <p className="mt-0.5 text-xs leading-5 text-ink/80">{description}</p>
                  </div>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-olive-dark size-8 shrink-0"
                  >
                    <path d={icon} />
                  </svg>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </main>
  );
}
