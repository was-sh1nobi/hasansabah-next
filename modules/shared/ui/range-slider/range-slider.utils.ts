export type RangeValue = readonly [number, number];

export const snapRangeValue = (
  value: number,
  min: number,
  max: number,
  step: number,
) => {
  const snapped = min + Math.round((value - min) / step) * step;
  return Number(Math.min(max, Math.max(min, snapped)).toFixed(10));
};

export const normalizeRange = (
  value: RangeValue,
  min: number,
  max: number,
  step: number,
): RangeValue => {
  const first = snapRangeValue(value[0], min, max, step);
  const second = snapRangeValue(value[1], min, max, step);
  return [Math.min(first, second), Math.max(first, second)];
};
