"use client";

import {
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from "react";

import {
  normalizeRange,
  snapRangeValue,
  type RangeValue,
} from "./range-slider.utils";

// Shared by both handles; all pseudo-element rules are Tailwind arbitrary variants.
const RANGE_INPUT_CLASSES = [
  "pointer-events-none absolute inset-y-0 start-[calc(var(--range-thumb-size)/-2)] m-0 h-11 w-[calc(100%_+_var(--range-thumb-size))] appearance-none border-0 bg-transparent p-0 outline-none [direction:inherit] focus-visible:z-4!",
  "[&::-webkit-slider-runnable-track]:h-0.5 [&::-webkit-slider-runnable-track]:border-0 [&::-webkit-slider-runnable-track]:bg-transparent [&::-moz-range-track]:h-0.5 [&::-moz-range-track]:border-0 [&::-moz-range-track]:bg-transparent [&::-moz-range-progress]:bg-transparent",
  "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:box-border [&::-webkit-slider-thumb]:size-[var(--range-thumb-size)] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:[margin-top:calc(1px_-_var(--range-thumb-size)/2)] [&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-3 [&::-webkit-slider-thumb]:border-sand [&::-webkit-slider-thumb]:bg-[var(--range-color)] [&::-webkit-slider-thumb]:shadow-[0_0_0_1px_var(--range-color)] [&::-webkit-slider-thumb]:transition-shadow [&::-webkit-slider-thumb]:duration-160",
  "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:box-border [&::-moz-range-thumb]:size-[var(--range-thumb-size)] [&::-moz-range-thumb]:cursor-grab [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-3 [&::-moz-range-thumb]:border-sand [&::-moz-range-thumb]:bg-[var(--range-color)] [&::-moz-range-thumb]:shadow-[0_0_0_1px_var(--range-color)] [&::-moz-range-thumb]:transition-shadow [&::-moz-range-thumb]:duration-160",
  "focus-visible:[&::-webkit-slider-thumb]:outline-2 focus-visible:[&::-webkit-slider-thumb]:outline-offset-4 focus-visible:[&::-webkit-slider-thumb]:outline-[var(--range-color)] focus-visible:[&::-moz-range-thumb]:outline-2 focus-visible:[&::-moz-range-thumb]:outline-offset-4 focus-visible:[&::-moz-range-thumb]:outline-[var(--range-color)]",
  "active:[&::-webkit-slider-thumb]:cursor-grabbing active:[&::-webkit-slider-thumb]:shadow-[0_0_0_5px_color-mix(in_srgb,var(--range-color)_15%,transparent)] active:[&::-moz-range-thumb]:cursor-grabbing active:[&::-moz-range-thumb]:shadow-[0_0_0_5px_color-mix(in_srgb,var(--range-color)_15%,transparent)]",
  "disabled:[&::-webkit-slider-thumb]:pointer-events-none disabled:[&::-moz-range-thumb]:pointer-events-none motion-reduce:[&::-webkit-slider-thumb]:transition-none motion-reduce:[&::-moz-range-thumb]:transition-none",
].join(" ");

export type { RangeValue } from "./range-slider.utils";

type Props = {
  min: number;
  max: number;
  step?: number;
  value?: RangeValue;
  defaultValue?: RangeValue;
  name?: string;
  label?: string;
  minLabel?: string;
  maxLabel?: string;
  locale?: string;
  unit?: string;
  dir?: "rtl" | "ltr";
  disabled?: boolean;
  onChange?: (value: RangeValue) => void | Promise<void>;
};

export function RangeSlider({
  min,
  max,
  step: stepProp,
  value,
  defaultValue,
  name,
  label,
  minLabel,
  maxLabel,
  locale,
  unit,
  dir = "rtl",
  disabled,
  onChange,
}: Props) {
  const [selected, setSelected] = useState<RangeValue>(
    defaultValue ?? [min, max],
  );
  const minimumInput = useRef<HTMLInputElement>(null);
  const maximumInput = useRef<HTMLInputElement>(null);
  const step = stepProp && stepProp > 0 ? stepProp : 1;
  const ceiling = Math.max(min + step, max);
  const range = normalizeRange(value ?? selected, min, ceiling, step);
  const percentage = (current: number) =>
    ((current - min) / (ceiling - min)) * 100;
  const format = (current: number) =>
    `${new Intl.NumberFormat(locale ?? "fa-IR").format(current)}${unit ? ` ${unit}` : ""}`;
  const minimumLabel = minLabel ?? "حداقل";
  const maximumLabel = maxLabel ?? "حداکثر";

  const update = async (edge: "min" | "max", raw: number) => {
    const current = normalizeRange(
      value ?? selected,
      min,
      ceiling,
      step,
    );
    const next = snapRangeValue(raw, min, ceiling, step);
    const result: RangeValue =
      edge === "min"
        ? [Math.min(next, current[1]), current[1]]
        : [current[0], Math.max(next, current[0])];
    setSelected(result);
    await onChange?.(result);
    return edge === "min" ? result[0] : result[1];
  };

  const handleTrackClick = async (event: MouseEvent<HTMLDivElement>) => {
    if (disabled || (event.target as HTMLElement).tagName === "INPUT") return;

    const box = event.currentTarget.getBoundingClientRect();
    const position = Math.min(
      1,
      Math.max(0, (event.clientX - box.left) / box.width),
    );
    const raw =
      min + (dir === "ltr" ? position : 1 - position) * (ceiling - min);
    const current = normalizeRange(value ?? selected, min, ceiling, step);
    const edge =
      current[0] === current[1]
        ? raw <= current[0]
          ? "min"
          : "max"
        : Math.abs(raw - current[0]) <= Math.abs(raw - current[1])
          ? "min"
          : "max";

    await update(edge, raw);
    (edge === "min" ? minimumInput : maximumInput).current?.focus();
  };

  return (
    <div
      className="group/range w-full [--range-color:var(--color-olive-dark)] [--range-thumb-size:20px] data-[disabled]:opacity-45 pointer-coarse:[--range-thumb-size:28px]"
      dir={dir}
      data-disabled={disabled || undefined}
      role="group"
      aria-label={label ?? "انتخاب محدوده"}
    >
      <div
        className="relative mx-[calc(var(--range-thumb-size)/2)] h-11 cursor-pointer [-webkit-tap-highlight-color:transparent] group-data-[disabled]/range:cursor-not-allowed"
        style={
          {
            "--range-start": `${percentage(range[0])}%`,
            "--range-end": `${percentage(range[1])}%`,
          } as CSSProperties
        }
        onClick={handleTrackClick}
      >
        <div
          className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-[color-mix(in_srgb,var(--range-color)_20%,transparent)]"
          aria-hidden="true"
        >
          <div className="absolute start-[var(--range-start)] end-[calc(100%_-_var(--range-end))] h-full rounded-[inherit] bg-[var(--range-color)]" />
        </div>
        <input
          ref={minimumInput}
          className={RANGE_INPUT_CLASSES}
          type="range"
          name={name ? `${name}-min` : undefined}
          min={min}
          max={ceiling}
          step={step}
          value={range[0]}
          aria-label={minimumLabel}
          aria-valuemax={range[1]}
          aria-valuetext={format(range[0])}
          disabled={disabled}
          style={{ zIndex: range[0] === ceiling ? 3 : 1 }}
          onChange={(event) => {
            void update("min", Number(event.target.value));
          }}
        />
        <input
          ref={maximumInput}
          className={RANGE_INPUT_CLASSES}
          type="range"
          name={name ? `${name}-max` : undefined}
          min={min}
          max={ceiling}
          step={step}
          value={range[1]}
          aria-label={maximumLabel}
          aria-valuemin={range[0]}
          aria-valuetext={format(range[1])}
          disabled={disabled}
          onChange={(event) => {
            void update("max", Number(event.target.value));
          }}
        />
      </div>
      <div className="flex justify-between gap-4">
        <div className="grid min-w-0 gap-2">
          <span className="text-ink-muted text-xs">{minimumLabel}</span>
          <output className="text-xs leading-[1.6] wrap-anywhere tabular-nums">
            {format(range[0])}
          </output>
        </div>
        <div className="grid min-w-0 gap-2 text-end">
          <span className="text-ink-muted text-xs">{maximumLabel}</span>
          <output className="text-xs leading-[1.6] wrap-anywhere tabular-nums">
            {format(range[1])}
          </output>
        </div>
      </div>
    </div>
  );
}
