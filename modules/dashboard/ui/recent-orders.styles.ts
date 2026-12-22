export const styles = {
  order: `
    [border:1px_solid_#a48f5f80] rounded-[.9rem] bg-[#fff6e180] mb-[.6rem]
    last:mb-0
    [&_summary]:grid [&_summary]:grid-cols-[1.1fr_1fr_auto_auto] [&_summary]:items-center
    [&_summary]:gap-[.65rem] [&_summary]:p-[.85rem] [&_summary]:list-none [&_summary]:cursor-pointer
    [&_summary::-webkit-details-marker]:hidden
    [&[open]_.tw-recent-orders-chevron]:[transform:rotate(180deg)]
    [&_summary:focus-visible]:[outline:2px_solid_#a88535] [&_summary:focus-visible]:outline-offset-[3px]
    max-sm:[&_summary]:grid-cols-[minmax(0,1fr)_auto] max-sm:[&_summary]:gap-[.6rem] max-sm:[&_summary]:p-3
  `,
  orderIdentity: `
    min-w-0
    [&_strong]:block [&_strong]:text-[.8rem] [&_strong]:wrap-anywhere
    [&_time]:block [&_time]:mt-[.3rem] [&_time]:text-[.65rem] [&_time]:text-[#776b4c]
    max-sm:col-start-1
  `,
  amount: `
    text-[.8rem] font-bold whitespace-nowrap
    [&_small]:text-[.65rem]
    max-sm:col-start-1 max-sm:row-start-2
  `,
  badge: `
    inline-flex items-center justify-center gap-[.4rem] rounded-[.65rem] [padding:.3rem_.6rem] bg-[#edc67966]
    text-[#76511e] text-[.65rem] whitespace-nowrap
    [&_svg]:w-[1.15rem] [&_svg]:h-[1.15rem]
    [&[data-status=shipping]]:bg-[#abb76766] [&[data-status=shipping]]:text-[#485524]
    [&[data-status=delivered]]:bg-[#abb76766] [&[data-status=delivered]]:text-[#485524]
    [&[data-status=cancelled]]:text-[#91492b] [&[data-status=cancelled]]:bg-[#d49b7a44]
    max-sm:col-start-2 max-sm:row-start-1 max-sm:text-[.6rem]
  `,
  chevron: `
    tw-recent-orders-chevron
    [transition:transform_150ms]
    max-sm:col-start-2 max-sm:row-start-2 max-sm:justify-self-end
  `,
  orderLink: `
    block w-fit [margin:.75rem_auto] text-[.65rem] underline [text-underline-offset:3px]
    focus-visible:[outline:2px_solid_#a88535] focus-visible:outline-offset-[3px]
  `,
  empty: `
    grid justify-items-center gap-4 [padding:2rem_1rem] text-[.85rem]
    [&_svg]:w-10
    [&_a]:underline
  `,
  tableScroll: `
    overflow-x-auto [border:1px_solid_#c9a66f] rounded-[0.55rem]
    focus-visible:[outline:2px_solid_#917035] focus-visible:outline-offset-[2px]
  `,
  table: `
    w-full min-w-152 border-collapse text-[#332b20] text-[0.78rem] leading-[1.45] text-start
    [&_thead]:bg-[#efddbc] [&_thead]:text-[#2d2418]
    [&_tr_>_*]:[padding:0.5rem_clamp(0.55rem,_1.3vw,_0.9rem)] [&_tr_>_*]:[border-block-end:1px_solid_#d5b784a8]
    [&_tr_>_*]:text-start
    [&_tr_>_:not(.tw-recent-orders-products)]:whitespace-nowrap
    [&_tr_>_:last-child]:text-center
    [&_tbody_tr:last-child_>_*]:[border-block-end:0]
    [&_tbody_th]:font-bold
  `,
  orderNumber: "wrap-anywhere whitespace-normal",
  products: `
    tw-recent-orders-products
    [&_span]:block
  `,
  tableBadge: `
    [min-block-size:1.5rem] inline-block [padding:0.15rem_0.5rem] [border:1px_solid] text-[0.72rem] font-[650]
    leading-[1.4] border-[#dbb573] rounded-full bg-[#f7e2bb] text-[#744916]
    [&[data-status="delivered"]]:border-[#a4b797] [&[data-status="delivered"]]:bg-[#e0e9d8]
    [&[data-status="delivered"]]:text-[#345334]
    [&[data-status="cancelled"]]:border-[#dbab97] [&[data-status="cancelled"]]:bg-[#f7e1d8]
    [&[data-status="cancelled"]]:text-[#803c29]
  `,
  tableAction: `
    [min-block-size:1.5rem] inline-block [padding:0.15rem_0.5rem] [border:1px_solid] text-[0.72rem] font-[650]
    leading-[1.4] border-[#bd9e6d] rounded-[0.45rem] bg-[#faeed7] text-[#433722] cursor-pointer
    [transition:background-color_160ms_ease]
    hover:bg-[#eed9b4]
    [&[aria-expanded="true"]]:bg-[#eed9b4]
    focus-visible:[outline:2px_solid_#917035] focus-visible:outline-offset-[2px]
  `,
  details: `
    bg-[#f6e8cd]
    [&_>_td]:[padding-block:0.95rem_0.2rem]
  `,
};
