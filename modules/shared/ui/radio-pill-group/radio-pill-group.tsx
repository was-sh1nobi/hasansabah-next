"use client";

import { cn } from "@/modules/shared/utils/cn";

export function RadioPillGroup<T extends string>({
  name,
  legend,
  options,
  value,
  onChange,
  compact = false,
}: {
  name: string;
  legend: string;
  options: readonly { id: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
  compact?: boolean;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className={compact ? "sr-only" : "text-ink mx-auto mb-4 text-center text-lg font-bold sm:text-xl"}>
        {legend}
      </legend>
      <div className={compact ? "flex flex-wrap gap-1" : "mx-auto flex max-w-[260px] flex-col gap-2.5"}>
        {options.map((opt) => {
          const checked = opt.id === value;
          return (
            <label
              key={opt.id}
              className={cn(
                "has-[:focus-visible]:ring-olive-dark/50 relative flex cursor-pointer items-center justify-center rounded-full border font-medium transition-colors select-none has-[:focus-visible]:ring-2",
                compact ? "gap-1.5 px-2 py-1 text-xs" : "px-10 py-2 text-sm sm:text-[15px]",
                checked
                  ? "border-olive-dark/45 bg-olive/28 text-ink"
                  : "border-olive-dark/25 bg-cream/35 text-ink/85 hover:bg-cream/60",
              )}
            >
              <input
                type="radio"
                name={name}
                value={opt.id}
                checked={checked}
                onChange={() => onChange(opt.id)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  "flex shrink-0 items-center justify-center rounded-full transition-colors",
                  compact ? "size-3" : "absolute start-3.5 size-4",
                  checked
                    ? "bg-olive-dark"
                    : "border-olive-dark/45 border bg-transparent",
                )}
              >
                {checked && (
                  <span className="bg-cream size-1.5 rounded-full" />
                )}
              </span>
              <span>{opt.label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
