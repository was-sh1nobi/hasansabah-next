const panel = "min-w-0 rounded-xl border border-[#c6a674] bg-[#faefd8] shadow-[0_3px_10px_#80552618]";
const control = "rounded-md border border-[#d6bb90] bg-[#fff5e3] px-2.5 py-1.5 text-xs text-[#514631] shadow-[inset_0_1px_2px_#8864370d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#877046]";

export const styles = {
  page: "grid min-w-0 gap-5 text-[#352d20]",
  stats: "grid grid-cols-2 gap-3 lg:grid-cols-4",
  stat: `${panel} flex min-h-23 flex-col justify-center px-3 py-3 sm:px-5 sm:py-4`,
  filters: `${panel} px-4 py-3`,
  tabs: "flex flex-wrap gap-x-4 gap-y-1 border-b border-[#d7bd943d] sm:gap-x-5",
  tab: "cursor-pointer border-b-2 border-transparent px-1 pb-2 pt-1 text-xs whitespace-nowrap text-[#776a53] transition-colors hover:text-olive-dark aria-pressed:border-olive-dark aria-pressed:font-bold aria-pressed:text-olive-dark focus-visible:outline-2 focus-visible:outline-gold",
  controls: "mt-4 flex flex-wrap items-center justify-between gap-3",
  search: `${control} flex w-full max-w-[22rem] items-center gap-2 sm:flex-1`,
  select: `${control} cursor-pointer max-w-full`,
  tablePanel: `${panel} px-3 py-4 sm:px-4 sm:py-5`,
  tableScroll: "overflow-x-auto rounded-lg border border-[#cfb28a] focus-visible:outline-2 focus-visible:outline-gold",
  table: "w-full min-w-[690px] border-collapse text-start text-xs leading-relaxed [&_thead]:bg-[#efddbc] [&_th]:font-bold [&_th]:whitespace-nowrap [&_tr>*]:px-2 [&_tr>*]:py-2.5 [&_tr>*]:text-start [&_tr>*]:border-b [&_tr>*]:border-[#d7bd9480] [&_tr>*:last-child]:text-center [&_tbody_tr:last-child>*]:border-b-0",
  productImage: "relative size-10 shrink-0 overflow-hidden rounded-md border border-[#d9c5a5] bg-[#eee1c6]",
  badge: "inline-flex rounded-full border border-[#dab577] bg-[#f7e2bb] px-2 py-0.5 whitespace-nowrap text-[11px] font-medium text-[#76501e] data-[status=delivered]:border-[#a7c3a5] data-[status=delivered]:bg-[#e1ebd9] data-[status=delivered]:text-[#3f6141] data-[status=cancelled]:border-[#d8a39c] data-[status=cancelled]:bg-[#f5dcd5] data-[status=cancelled]:text-[#923f42]",
  action: "inline-flex cursor-pointer items-center justify-center rounded-md border border-[#b39b74] bg-[#fff3db] px-1.5 py-1 text-[11px] leading-tight whitespace-nowrap text-[#453c2c] transition-colors hover:bg-[#eedbb5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
  primaryAction: "inline-flex cursor-pointer items-center justify-center rounded-md border border-olive-dark bg-olive-dark px-1.5 py-1 text-[11px] leading-tight whitespace-nowrap text-cream transition-colors hover:bg-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
  details: `${panel} grid gap-5 p-4 sm:p-6`,
  pagination: "flex flex-wrap items-center justify-center gap-2 text-xs text-[#6d6048]",
  pageButton: "grid size-8 cursor-pointer place-items-center rounded-full transition-colors hover:bg-[#e9d8b5] aria-[current=page]:bg-[#60613a] aria-[current=page]:font-bold aria-[current=page]:text-cream focus-visible:outline-2 focus-visible:outline-gold",
};
