import type { Metadata, Viewport } from "next";
import Image from "next/image";
import { Lalezar, Vazirmatn } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { QueryProvider } from "@/modules/shared/query/query-provider";
import { UserProvider } from "@/modules/account/ui/user-provider";
import "./tailwind.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const lalezar = Lalezar({
  weight: "400",
  subsets: ["arabic", "latin"],
  variable: "--font-lalezar",
  display: "swap",
});

const iranNastaliq = localFont({
  src: "../public/fonts/IranNastaliq.ttf",
  variable: "--font-iran-nastaliq",
  display: "swap",
  fallback: ["serif"],
});

export const metadata: Metadata = {
  title: "حسن صباح | برنج اصل ایرانی",
  description:
    "حسن صباح؛ برنج اصل ایرانی. عطر اصالت، در هر دانه. مشاهده محصولات.",
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#e4d3ad",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${lalezar.variable} ${iranNastaliq.variable}`}
    >
      <body className="bg-sand font-sans text-ink antialiased selection:bg-olive selection:text-cream [&_:is(input,textarea,select):-webkit-autofill]:bg-transparent! [&_:is(input,textarea,select):-webkit-autofill]:[-webkit-text-fill-color:var(--color-ink)] [&_:is(input,textarea,select):-webkit-autofill]:[-webkit-box-shadow:0_0_0_1000px_transparent_inset] [&_:is(input,textarea,select):-webkit-autofill]:[transition:background-color_999999s_ease-in-out_0s]">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
          <Image
            src="/backgrounds/bg.webp"
            alt=""
            fill
            sizes="max(100vw, 56svh)"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            className="object-cover object-center"
          />
        </div>
        <QueryProvider><UserProvider>{children}</UserProvider></QueryProvider>
      </body>
    </html>
  );
}
