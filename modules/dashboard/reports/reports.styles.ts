const panel = "min-w-0 rounded-xl border border-[#c6a674] bg-[#faefd8] shadow-[0_3px_10px_#80552618]";
export const styles = {
  page: "grid min-w-0 gap-4 text-[#352d20] sm:gap-5",
  toolbar: "flex flex-wrap items-center justify-between gap-3",
  periodGroup: "inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#c9ad84] bg-[#e8d2aa99] p-1",
  period: "inline-flex cursor-pointer items-center justify-center gap-1 rounded-md px-2.5 py-1.5 text-xs text-[#756751] transition-colors hover:bg-[#faefd8]/65 focus-visible:outline-2 focus-visible:outline-gold aria-pressed:bg-[#faefd8] aria-pressed:font-bold aria-pressed:text-[#352d20] aria-pressed:shadow-sm",
  select: "max-w-full cursor-pointer rounded-md border border-[#c9ad84] bg-[#fff4dd] px-3 py-1.5 text-xs font-semibold text-[#514631] focus-visible:outline-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-45",
  stats: "grid min-w-0 grid-cols-2 gap-3 min-[1100px]:grid-cols-4 sm:gap-4",
  stat: `${panel} flex min-w-0 flex-col justify-center gap-2 p-3 sm:p-4`,
  middle: "grid min-w-0 gap-4 min-[1100px]:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)] sm:gap-5",
  panel: `${panel} grid content-start gap-4 p-4 sm:p-5`,
  heading: "text-sm font-extrabold sm:text-base",
  tableScroll: "overflow-x-auto rounded-md border border-[#d7bd94] focus-visible:outline-2 focus-visible:outline-gold",
  table: "w-full min-w-[620px] border-collapse text-start text-xs leading-relaxed [&_thead]:bg-[#efddbc] [&_th]:font-bold [&_th]:whitespace-nowrap [&_tr>*]:px-3 [&_tr>*]:py-3 [&_tr>*]:text-start [&_tr>*]:border-b [&_tr>*]:border-[#d7bd9480] [&_tbody_tr:last-child>*]:border-b-0",
  badge: "inline-flex rounded-full border border-[#dab577] bg-[#f7e2bb] px-2 py-0.5 whitespace-nowrap text-[11px] font-medium text-[#76501e] data-[status=delivered]:border-[#a7c3a5] data-[status=delivered]:bg-[#e1ebd9] data-[status=delivered]:text-[#3f6141] data-[status=cancelled]:border-[#d8a39c] data-[status=cancelled]:bg-[#f5dcd5] data-[status=cancelled]:text-[#923f42]",
};
