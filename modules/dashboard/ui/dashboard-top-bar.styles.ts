export const styles = {
  topBar: `
    relative z-2 flex flex-wrap items-center justify-between gap-x-5 gap-y-[0.7rem] [margin-block-end:1rem]
    [padding-block-end:0.9rem] [border-block-end:1px_solid_#ae895780] text-[#322c1e]
    [&_:is(a,_button,_input,_summary):focus-visible]:[outline:2px_solid_#94703a]
    [&_:is(a,_button,_input,_summary):focus-visible]:outline-offset-[2px]
  `,
  greeting: `
    [min-inline-size:0]
    [&_p]:text-[clamp(0.95rem,_1.65vw,_1.3rem)] [&_p]:font-extrabold [&_p]:leading-[1.5] [&_p]:wrap-anywhere
  `,
  date: "block [min-block-size:1.2em] [margin-block-start:0.15rem] text-[#5d4d36] text-[0.72rem] leading-[1.2]",
  tools: "flex [flex:0_1_17rem] items-center gap-2 [min-inline-size:0]",
  search: `
    relative flex-1 [min-inline-size:0]
    [&_input]:w-full [&_input]:[min-block-size:2rem] [&_input]:py-[0.3rem]
    [&_input]:[padding-inline:2rem_0.5rem] [&_input]:[border:1px_solid_#b9966399] [&_input]:rounded-[0.45rem]
    [&_input]:bg-[#fff3dc] [&_input]:text-[#322c1e] [&_input]:text-[0.75rem]
    [&_input]:[box-shadow:inset_0_1px_2px_#88643712]
    [&_input::placeholder]:text-[#6b5b40]
    [&:focus-within_.tw-dashboard-top-bar-results]:block
  `,
  searchButton: `
    absolute inset-y-0 start-[0.2rem] grid w-[1.6rem] place-items-center text-[#66573b] cursor-pointer
    [&_svg]:w-4 [&_svg]:h-4
  `,
  iconControl: `
    [&_svg]:w-4 [&_svg]:h-4
    relative grid flex-none w-8 h-8 place-items-center [border:1px_solid_#b9966399] rounded-full bg-[#faebcd]
    text-[#4a412e] list-none cursor-pointer
    [&::-webkit-details-marker]:hidden
    hover:bg-[#f0dfb8]
  `,
  results: `
    tw-dashboard-top-bar-results
    absolute [inset-block-start:calc(100%_+_0.35rem)] [border:1px_solid_#b9966399] rounded-[0.55rem]
    bg-[#fff3dc] [box-shadow:0_4px_10px_#684a2526] text-[0.75rem] hidden inset-x-0
    [min-inline-size:min(9rem,_100%)] p-1
    [&_a]:block [&_a]:[padding:0.35rem_0.5rem]
    [&_p]:block [&_p]:[padding:0.35rem_0.5rem]
    [&_a:hover]:rounded-[0.3rem] [&_a:hover]:bg-[#ead9b5]
    [&_a:focus-visible]:rounded-[0.3rem] [&_a:focus-visible]:bg-[#ead9b5]
  `,
  notice: `
    absolute [inset-block-start:calc(100%_+_0.35rem)] [border:1px_solid_#b9966399] rounded-[0.55rem]
    bg-[#fff3dc] [box-shadow:0_4px_10px_#684a2526] text-[0.75rem] end-0 [inline-size:10.5rem] p-[0.65rem]
  `,
  notifications: "relative",
  cartCount: `
    absolute [inset-block-start:-0.3rem] start-[-0.28rem] [min-inline-size:0.95rem] [padding:0_0.16rem]
    rounded-full bg-[#354025] text-[#fff1d2] text-[0.61rem] leading-[0.95rem] text-center
  `,
};
