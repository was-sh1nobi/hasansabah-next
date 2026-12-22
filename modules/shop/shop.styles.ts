import animations from "./shop.animations.module.css";

export const styles = {
  page: `
    relative isolate overflow-clip py-[clamp(7rem,_11vw,_9.5rem)_4rem] text-[#292319]
    [&_:is(a,_button,_select,_summary,_input[type="checkbox"]):focus-visible]:[outline:2px_solid_#876632]
    [&_:is(a,_button,_select,_summary,_input[type="checkbox"]):focus-visible]:outline-offset-[2px]
  `,
  inner: `
    w-[min(74.5rem,_calc(100%_-_2rem))] mx-auto
    lg:w-[min(74.5rem,_calc(100%_-_min(24vw,_18rem)))]
  `,
  artwork: "absolute -z-1 inset-0 overflow-hidden pointer-events-none",
  castle: `${animations.castle} absolute [inset-block-start:clamp(6.75rem,_10.5vw,_9.5rem)] start-[clamp(-9rem,_-7vw,_-2rem)] w-[clamp(25rem,_48vw,_42rem)] aspect-[2720_/_1530] mix-blend-multiply opacity-[0]
    [&_img]:[border:0] [&_img]:[outline:0] [&_img]:object-contain
    max-lg:-start-36`,
  panicles: `
    absolute [inset-block-end:0.25rem] -end-16 w-[clamp(12rem,_24vw,_22rem)] aspect-square mix-blend-multiply
    opacity-[0.23] [mask-image:radial-gradient(ellipse_at_42%_60%,_#000_33%,_transparent_76%)]
    [&_img]:[border:0] [&_img]:[outline:0] [&_img]:object-contain
    max-lg:hidden
  `,
  productImage: `
    [&_img]:[border:0] [&_img]:[outline:0] [&_img]:object-contain
    relative grid h-[clamp(8.5rem,_14vw,_12.5rem)] [margin:0.4rem_0.35rem_0.5rem] place-items-center text-[#796646]
  `,
  hero: `
    relative max-w-184 [margin:0_auto_clamp(1.3rem,_2.8vw,_2.4rem)] px-[0.3rem] text-center
    [&_h1]:[margin-block-start:0.45rem] [&_h1]:text-[clamp(1.65rem,_3vw,_2.85rem)] [&_h1]:font-[850]
    [&_h1]:leading-[1.4]
  `,
  eyebrow: `
    flex items-center justify-center gap-[0.65rem] text-[#685334] text-[0.81rem] font-[650]
    [&::before]:[flex:0_1_4rem] [&::before]:h-px
    [&::before]:[background:linear-gradient(90deg,_transparent,_#9f7d46)] [&::before]:content-['']
    [&::after]:[flex:0_1_4rem] [&::after]:h-px
    [&::after]:[background:linear-gradient(90deg,_transparent,_#9f7d46)] [&::after]:content-['']
    [&::after]:[transform:scaleX(-1)]
  `,
  heroDescription: "[margin-block-start:0.4rem] text-[#594a34] text-[clamp(0.78rem,_1.25vw,_1rem)] leading-[1.8]",
  catalog: `
    grid items-start gap-[clamp(1rem,_2vw,_1.7rem)] [scroll-margin-block-start:1rem]
    lg:grid-cols-[clamp(11.25rem,_18vw,_16.25rem)_minmax(0,_1fr)]
  `,
  filters: `
    min-w-0 [border:1px_solid_#c3a475ad] rounded-[0.7rem] bg-[#fbf3e5] [box-shadow:0_3px_8px_#72512d21]
    text-[0.79rem]
  `,
  filtersBody: `
    p-4
    max-lg:[&[data-expanded="false"]]:hidden
    max-lg:[padding-block-start:0]
  `,
  filtersToggle: `
    hidden list-none text-[#342d21] font-[750] cursor-pointer
    [&::after]:w-[0.4rem] [&::after]:h-[0.4rem] [&::after]:me-[0.12rem]
    [&::after]:[border-inline-end:1px_solid_#746347] [&::after]:[border-block-end:1px_solid_#746347]
    [&::after]:[transform:rotate(45deg)] [&::after]:content-['']
    [&[aria-expanded="true"]::after]:[transform:rotate(225deg)]
    max-lg:flex max-lg:w-full max-lg:justify-between max-lg:items-center max-lg:[padding:0.7rem_0.9rem]
  `,
  search: `
    flex items-center gap-[0.45rem] min-h-8 px-[0.55rem] [border:1px_solid_#c4b397] rounded-[0.45rem]
    bg-[#fffaf3] text-[#635943]
    [&_input]:flex-1 [&_input]:w-full [&_input]:min-w-0 [&_input]:py-[0.35rem] [&_input]:[background:transparent]
    [&_input:focus-visible]:[outline:none]
    focus-within:[outline:2px_solid_#917449] focus-within:outline-offset-[2px]
    [&_svg]:w-[0.95rem] [&_svg]:h-[0.95rem]
  `,
  add: `
    [&_svg]:w-[0.95rem] [&_svg]:h-[0.95rem]
    flex items-center justify-center gap-[0.35rem] min-h-[2.05rem] [margin-block-start:auto] p-[0.3rem]
    [border:1px_solid_#7e7952] rounded-[0.38rem] text-[#44482e] text-[0.77rem] font-bold cursor-pointer
    [transition:background-color_160ms_ease]
    [&:hover:enabled]:bg-[#e8e4cd]
    disabled:opacity-[0.55] disabled:cursor-default
    motion-reduce:transition-none
  `,
  activeFilters: "[border-block-end:1px_solid_#d8c6a9] [padding-block:0.75rem_0.5rem]",
  filterGroup: `
    [border-block-end:1px_solid_#d8c6a9] py-[0.6rem]
    [&_summary]:list-none [&_summary]:text-[#342d21] [&_summary]:font-[750] [&_summary]:cursor-pointer
    [&_summary]:flex [&_summary]:items-center [&_summary]:justify-between
    [&_summary::-webkit-details-marker]:hidden
    [&_summary::after]:w-[0.4rem] [&_summary::after]:h-[0.4rem] [&_summary::after]:me-[0.12rem]
    [&_summary::after]:[border-inline-end:1px_solid_#746347]
    [&_summary::after]:[border-block-end:1px_solid_#746347] [&_summary::after]:[transform:rotate(45deg)]
    [&_summary::after]:content-['']
    [&[open]_summary::after]:[transform:rotate(225deg)]
  `,
  available: `
    [border-block-end:1px_solid_#d8c6a9] flex items-center gap-[0.45rem] cursor-pointer
    [padding-block:0.75rem_0.15rem] [border:0]
    [&_input]:flex-none [&_input]:accent-[#596141]
  `,
  filterHeading: `
    flex items-center justify-between gap-[0.4rem] flex-wrap text-[#3a3225]
    [&_button]:text-[#626541] [&_button]:text-[0.68rem] [&_button]:cursor-pointer
    [&_button:disabled]:opacity-[0.55] [&_button:disabled]:cursor-default
  `,
  chips: `
    flex flex-wrap gap-[0.3rem]
    [&:not(:empty)]:[padding-block-start:0.4rem]
    [&_button]:[padding:0.2rem_0.4rem] [&_button]:[border:1px_solid_#b6a17b] [&_button]:rounded-[0.36rem]
    [&_button]:text-[#514430] [&_button]:text-[0.72rem] [&_button]:leading-[1.4] [&_button]:cursor-pointer
    [&_button]:bg-[#eaddc4]
  `,
  options: "grid gap-[0.35rem] [margin-block-start:0.55rem]",
  option: `
    flex items-center gap-[0.45rem] cursor-pointer
    [&_small]:ms-auto [&_small]:text-[#665942]
  `,
  priceNote: "[margin-block-start:0.5rem] text-[#665942] text-[0.69rem]",
  results: "min-w-0 [scroll-margin-block-start:1rem]",
  products: `
    [&_>_li]:min-w-0
    grid grid-cols-1 gap-[clamp(0.75rem,_1.3vw,_1.15rem)] m-0 p-0 list-none
    min-[34rem]:grid-cols-2
    lg:grid-cols-3
  `,
  toolbar: `
    flex flex-wrap items-center [gap:0.4rem_0.8rem] min-h-8 [margin-block-end:0.8rem] text-[#594a34]
    text-[0.75rem]
  `,
  breadcrumb: `
    flex items-center gap-[0.35rem] text-[#665942]
    [&_a:hover]:underline
  `,
  sort: `
    flex items-center gap-1 ms-auto [padding:0.24rem_0.38rem] [border:1px_solid_#c3a475ad] rounded-[0.4rem]
    bg-[#fbf3e5]
    [&_select]:[max-inline-size:8.5rem] [&_select]:text-[#3f3627] [&_select]:cursor-pointer
  `,
  card: `
    relative flex h-full flex-col min-w-0 p-3 [border:1px_solid_#c9ab7ead] rounded-[0.75rem] bg-[#fcf6eb]
    [box-shadow:0_4px_11px_#76522e26] [transition:box-shadow_180ms_ease,_border-color_180ms_ease]
    hover:border-[#a58251] hover:[box-shadow:0_6px_15px_#76522e33]
    motion-reduce:transition-none
  `,
  productBadges: `
    absolute z-1 [inset-block-start:0.65rem] end-[0.65rem] start-[2.85rem] flex flex-wrap justify-end gap-1
    pointer-events-none
  `,
  weightBadge: "[padding:0.18rem_0.36rem] rounded-[0.25rem] text-[0.67rem] font-bold bg-[#e8d2a1] text-[#50391e]",
  premiumBadge: "[padding:0.18rem_0.36rem] rounded-[0.25rem] text-[0.67rem] font-bold bg-[#3e462b] text-[#ffe8ad]",
  favorite: `
    absolute z-1 [inset-block-start:0.44rem] start-[0.45rem] grid w-8 h-8 place-items-center rounded-full
    text-[#655b4a] cursor-pointer
    hover:bg-[#ead9b86b]
    [&[aria-pressed="true"]]:text-[#855434]
    [&[aria-pressed="true"]_svg]:fill-[#b87b4d]
  `,
  catalogControl: `
    [&[aria-current="true"]]:text-[#855434]
    [&[aria-current="true"]_svg]:fill-[#b87b4d]
    relative grid flex-none w-8 h-8 place-items-center [border:1px_solid_#b9966399] rounded-full bg-[#f9eacf]
    text-[#564930]
    hover:bg-[#fff3dc]
  `,
  productDetails: `
    grid gap-[0.15rem] [margin-block-end:0.65rem]
    [&_h2]:text-[#31291e] [&_h2]:text-[clamp(0.85rem,_1.13vw,_1.05rem)] [&_h2]:font-extrabold
    [&_p]:text-[#785633] [&_p]:text-[0.77rem] [&_p]:font-[650]
  `,
  cartStatus: `
    block [margin-block-start:0.4rem] text-[#4a5032] text-[0.72rem] text-center underline
    [text-underline-offset:2px]
  `,
  empty: `
    flex flex-wrap [gap:0.55rem_0.85rem] p-[1.3rem] [border:1px_solid_#c9ab7ead] rounded-[0.75rem] bg-[#fcf6eb]
    text-[#534631] text-[0.85rem]
    [&_:is(button,_a)]:text-[#495031] [&_:is(button,_a)]:font-bold [&_:is(button,_a)]:underline
    [&_:is(button,_a)]:cursor-pointer
  `,
  catalogActions: "flex gap-[0.35rem]",
  catalogCartCount: `
    absolute [inset-block-start:-0.18rem] start-[-0.17rem] min-w-4 px-[0.12rem] rounded-full bg-[#41482e]
    text-[#fff3dc] text-[0.65rem] leading-[1rem] text-center
  `,
};
