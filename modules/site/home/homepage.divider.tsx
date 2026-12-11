import { cn } from "@/modules/shared/utils/cn";

/**
 * Small ornamental flourish used between homepage sections: a diamond leaf
 * motif flanked by two hairlines.
 */

export function HomepageOrnament() {
  return (
    <svg
      viewBox="0 0 48 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      aria-hidden="true"
      className="h-4 w-12"
    >
      <path d="M24 1c-3 4-3 6 0 7 3-1 3-3 0-7Z" />
      <path d="M24 15c-3-4-3-6 0-7 3 1 3 3 0 7Z" />
      <path d="M17 8c-2-2-5-2-7 0 2 2 5 2 7 0Z" />
      <path d="M31 8c2-2 5-2 7 0-2 2-5 2-7 0Z" />
    </svg>
  );
}

type Props = {
  className?: string;
  lineClass?: string;
};

export function HomepageDivider({
  className,
  lineClass = "w-20 md:w-32",
}: Props) {
  return (
    <div
      className={cn(
        "flex items-center justify-center gap-4 text-ink/40",
        className,
      )}
    >
      <span className={cn("h-px bg-current", lineClass)} aria-hidden="true" />
      <HomepageOrnament />
      <span className={cn("h-px bg-current", lineClass)} aria-hidden="true" />
    </div>
  );
}
