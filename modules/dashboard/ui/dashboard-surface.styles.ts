export const styles = {
  page: "relative isolate",
  landscape: `
    absolute -z-1 [inset-block-start:-5.75rem] end-[-1rem] w-[min(74%,_52rem)] h-66 pointer-events-none opacity-80
    [background:url("/backgrounds/homepage/hero.bg.webp")_20%_27%_/_cover_no-repeat]
    [mask-image:linear-gradient(to_right,_transparent,_#000_4%_24%,_#0008_58%,_transparent_92%),_linear-gradient(to_bottom,_transparent,_#000_8%_42%,_transparent_100%)]
    [mask-composite:intersect] min-[70rem]:end-[-2.75rem]
    max-sm:[inset-block-start:-4rem] max-sm:w-[calc(100%_+_1rem)] max-sm:h-44 max-sm:opacity-[.38]
  `,
  frame: `
    [--corners:polygon(_1.15rem_0,_calc(100%_-_1.15rem)_0,_100%_1.15rem,_100%_calc(100%_-_1.15rem),_calc(100%_-_1.15rem)_100%,_1.15rem_100%,_0_calc(100%_-_1.15rem),_0_1.15rem_)]
    relative isolate [filter:drop-shadow(0_3px_4px_#5c3b2326)]
    [&::before]:content-[''] [&::before]:absolute [&::before]:-z-1 [&::before]:inset-0
    [&::before]:pointer-events-none [&::before]:[clip-path:var(--corners)] [&::before]:bg-[#ad7d42]
    [&::after]:content-[''] [&::after]:absolute [&::after]:-z-1 [&::after]:inset-px
    [&::after]:pointer-events-none [&::after]:[clip-path:var(--corners)]
    [&::after]:[background:linear-gradient(#fae9cdeb,_#fae9cdeb),_url("/backgrounds/bg.webp")_center_/_cover]
    [&::after]:[box-shadow:inset_0_0_0_4px_#e3bf89,_inset_0_0_0_5px_#ad7d428c]
  `,
};
