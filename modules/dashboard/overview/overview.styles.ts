export const styles = {
  page: `
    @container/overview text-[#34391c]
    [&_a:focus-visible]:[outline:2px_solid_#a88535] [&_a:focus-visible]:outline-offset-[3px]
    [&_button:focus-visible]:[outline:2px_solid_#a88535] [&_button:focus-visible]:outline-offset-[3px]
    [&_summary:focus-visible]:[outline:2px_solid_#a88535] [&_summary:focus-visible]:outline-offset-[3px]
  `,
  recentPanel: `
    [min-inline-size:0] p-[clamp(0.65rem,_2vw,_1.25rem)] [border:1px_solid_#bd975d] rounded-[0.8rem]
    bg-[#faeed7] [box-shadow:inset_0_0_0_2px_#dfbe8545,_0_3px_8px_#79511f19] [margin-block-start:1.15rem]
  `,
  orderPanel: `
    [min-inline-size:0] p-[clamp(0.65rem,_2vw,_1.25rem)] [border:1px_solid_#bd975d] rounded-[0.8rem]
    [background:linear-gradient(150deg,_#fcf1da,_#f8e9cb)]
    [box-shadow:inset_0_0_0_2px_#dfbe8545,_0_3px_8px_#79511f19]
    [&_.tw-overview-trackingSteps]:m-0
    [&_.tw-overview-trackingSteps_li]:gap-[0.4rem] [&_.tw-overview-trackingSteps_li]:px-[0.12rem]
    [&_.tw-overview-trackingSteps_li]:text-[#746245]
    [&_.tw-overview-trackingSteps_li_>_span]:w-3 [&_.tw-overview-trackingSteps_li_>_span]:h-3
    [&_.tw-overview-trackingSteps_li_>_span]:[border:1px_solid_#ad8b54]
    [&_.tw-overview-trackingSteps_li_>_span]:bg-[#faeed7]
    [&_.tw-overview-trackingSteps_li_>_span_svg]:hidden
    [&_.tw-overview-trackingSteps_li[data-complete="true"]_>_span]:border-[#58653d]
    [&_.tw-overview-trackingSteps_li[data-complete="true"]_>_span]:bg-[#58653d]
    [&_.tw-overview-trackingSteps_li[data-current="true"]_>_span]:[box-shadow:inset_0_0_0_2px_#faeed7]
    [&_.tw-overview-trackingSteps_li[data-current="true"]_>_span]:[outline:0]
    [&_.tw-overview-trackingSteps_li:not(:last-child)::after]:top-[0.34rem]
    [&_.tw-overview-trackingSteps_li:not(:last-child)::after]:h-px
    [&_.tw-overview-trackingSteps_small]:text-[0.65rem]
  `,
  orderPanels: `
    [margin-block-start:1.15rem] grid gap-4
    @min-[40rem]/overview:grid-cols-2
  `,
  panelTitle: `
    tw-overview-panelTitle
    [margin-block-end:0.7rem] text-[#2b261b] text-[0.95rem] font-extrabold
  `,
  quickBuyItem: `
    flex items-center gap-[0.45rem] [min-inline-size:0] p-2 [border:1px_solid_#d5bd9466]
    rounded-[0.65rem_0.48rem_0.6rem_0.5rem] bg-[#fdf2dcd9] [box-shadow:0_2px_4px_#72512b1c]
  `,
  productImage: `
    relative [flex:0_0_clamp(3.2rem,_12cqi,_6rem)] self-stretch [min-block-size:5rem] rounded-[0.4rem]
    bg-[#e7cda676]
    [&_img]:object-contain
  `,
  trackingArtwork: `
    [&_img]:object-contain
    relative [min-block-size:4.25rem] opacity-[0.87]
  `,
  productInfo: `
    grid flex-1 gap-[0.2rem] [min-inline-size:0] leading-[1.45]
    [&_h3]:text-[#33291c] [&_h3]:text-[0.73rem] [&_h3]:font-extrabold [&_h3]:wrap-anywhere
    [&_p]:text-[#655235] [&_p]:text-[0.66rem]
  `,
  quickBuyAction: `
    block [padding:0.24rem_0.3rem] [border:1px_solid_#74764b] rounded-[0.38rem] bg-[#343e22] text-[#fff0cb]
    text-[0.67rem] font-bold text-center cursor-pointer [transition:background-color_160ms_ease]
    hover:bg-[#505a32]
  `,
  trackingIntro: `
    grid grid-cols-[minmax(0,_1.2fr)_minmax(0,_1fr)] items-center gap-[0.35rem] [margin-block-end:0.55rem]
    [&_.tw-overview-panelTitle]:[margin-block-end:0.3rem]
    [&_p]:text-[#60523a] [&_p]:text-[0.73rem]
  `,
  trackingSteps: "tw-overview-trackingSteps",
};
