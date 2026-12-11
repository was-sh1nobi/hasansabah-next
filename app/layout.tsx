import type { Metadata, Viewport } from "next";
import { Lalezar, Vazirmatn } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { QueryProvider } from "@/modules/shared/query/query-provider";
import { UserProvider } from "@/modules/account/ui/user-provider";
import "./globals.css";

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
      <body>
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 bg-[url('/backgrounds/bg.webp')] bg-cover bg-center bg-no-repeat"
        />
        <QueryProvider><UserProvider>{children}</UserProvider></QueryProvider>
      </body>
    </html>
  );
}
