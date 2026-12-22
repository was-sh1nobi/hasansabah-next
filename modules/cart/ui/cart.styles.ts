const panel = "min-w-0 overflow-hidden rounded-xl border border-[#c6a674] bg-[#faefd8] shadow-[0_3px_10px_#80552618]";
const outlineButton = "inline-flex min-h-9 cursor-pointer items-center justify-center rounded-md border border-[#9f8961] bg-[#fff4dd] px-3 py-1.5 text-xs font-semibold text-[#453c2c] transition-colors hover:bg-[#eedbb5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-45";

export const styles = {
  grid: "grid min-w-0 items-start gap-5 text-[#352d20] min-[1100px]:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]",
  panel,
  listPanel: `${panel} @container`,
  listHeader: "border-b border-[#d7bd94] px-4 py-4 text-sm font-bold sm:px-5 sm:text-base",
  list: "divide-y divide-[#d7bd9480]",
  row: "grid scroll-mt-5 grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-3 gap-y-3 px-3 py-4 @min-[24rem]:grid-cols-[minmax(0,1fr)_auto_auto_auto] @min-[24rem]:gap-x-4 @min-[24rem]:px-5 target:bg-[#f1e0bb]",
  product: "col-span-full flex min-w-0 items-center gap-3 @min-[24rem]:col-span-1",
  image: "relative grid size-[4.25rem] shrink-0 place-items-center overflow-hidden rounded-lg border border-[#d7bd94] bg-[#eee1c6]",
  quantity: "inline-flex w-fit items-center gap-1 rounded-md border border-[#d7bd94] bg-[#fff4dd] px-1 text-[#514631]",
  quantityButton: "grid size-7 cursor-pointer place-items-center rounded transition-colors hover:bg-[#e9d8b5] focus-visible:outline-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-40",
  remove: "grid size-8 cursor-pointer place-items-center rounded-md text-[#8c7958] transition-colors hover:bg-[#f0dfc0] hover:text-[#994b3c] focus-visible:outline-2 focus-visible:outline-gold",
  footer: "flex flex-wrap items-center justify-between gap-3 border-t border-[#d7bd94] px-4 py-4",
  outlineButton,
  summary: `${panel} grid gap-4 p-4 sm:p-5`,
  summaryLine: "flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs",
  input: "w-full min-w-0 rounded-md border border-[#d7bd94] bg-[#fff5e3] px-2.5 py-2 text-xs text-[#514631] placeholder:text-[#897b61] focus-visible:outline-2 focus-visible:outline-gold",
  checkout: "inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-olive-dark bg-olive-dark px-3 py-2 text-center text-xs font-bold text-cream transition-colors hover:bg-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-50",
};
