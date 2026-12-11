import Link from "next/link";

import { cn } from "@/modules/shared/utils/cn";

/**
 * Temporary text emblem used in both the header and the footer until a real
 * logo asset exists. The `tone` switches the palette between the light paper
 * surface (header) and the olive footer band.
 */

type Props = {
  tone?: "olive" | "cream";
};

export function SiteBrand({ tone = "olive" }: Props) {
  const isCream = tone === "cream";

  return (
    <Link
      href="/"
      aria-label="حسن صباح — خانه"
      className={cn(
        "group inline-flex items-center gap-3 justify-self-start transition-opacity duration-200 hover:opacity-80",
        isCream ? "text-cream" : "text-ink",
      )}
    >
      <span
        className={cn(
          "relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border md:h-20 md:w-20",
          isCream ? "border-cream/40" : "border-olive-dark/50",
        )}
      >
        <span
          className={cn(
            "flex h-[86%] w-[86%] flex-col items-center justify-center rounded-full border text-center leading-none",
            isCream ? "border-cream/25" : "border-olive-dark/30",
          )}
        >
          <span className="font-display mt-1 text-[15px] md:text-lg">
            حسن صباح
          </span>
          <span
            className={cn(
              "mt-1 text-[6px] tracking-wide md:text-[7px]",
              isCream ? "text-cream/80" : "",
            )}
          >
            برنج اصل ایرانی
          </span>
        </span>
        {/* Ornamental rule, mirrors the emblem in the design */}
        <span
          aria-hidden="true"
          className={cn(
            "absolute -bottom-1 h-px w-8",
            isCream ? "bg-cream/30" : "bg-olive-dark/40",
          )}
        />
      </span>
    </Link>
  );
}
