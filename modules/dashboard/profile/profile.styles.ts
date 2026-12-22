const panel = "min-w-0 overflow-hidden rounded-xl border border-[#c6a674] bg-[#faefd8] shadow-[0_3px_10px_#80552618]";
const button = "inline-flex min-h-9 cursor-pointer items-center justify-center gap-2 rounded-md px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-45";

export const styles = {
  grid: "relative isolate grid min-w-0 items-start gap-5 text-[#352d20] min-[1100px]:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]",
  panel,
  heading: "border-b border-[#d7bd94] px-4 py-4 text-sm font-bold sm:px-5 sm:text-base",
  fields: "grid grid-cols-1 gap-x-4 gap-y-4 p-4 @min-[25rem]:grid-cols-2 sm:p-5",
  field: "grid min-w-0 content-start gap-2",
  label: "text-xs font-semibold text-[#453c2c]",
  input: "block min-h-10 w-full min-w-0 rounded-lg border border-[#d7bd94] bg-[#fff7e6] px-3 py-2 text-sm text-[#453c2c] shadow-[inset_0_1px_2px_#8864370d] placeholder:text-[#897b61] focus-visible:outline-2 focus-visible:outline-gold read-only:cursor-default",
  footer: "flex flex-wrap items-center justify-end gap-3 border-t border-[#d7bd94] px-4 py-4 sm:px-5",
  primary: `${button} border border-olive-dark bg-olive-dark text-cream hover:bg-olive`,
  secondary: `${button} border border-[#9f8961] bg-[#fff4dd] text-[#453c2c] hover:bg-[#eedbb5]`,
  summaryContent: "grid gap-4 px-4 py-5 sm:px-5",
  summaryItem: "flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs",
};
