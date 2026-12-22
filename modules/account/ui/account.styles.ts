export const styles = {
  landscape: `
    absolute -z-1 [inset:-2.25rem_auto_auto_0] w-[min(81%,_90rem)] h-[clamp(20rem,_29vw,_29rem)]
    [background:url("/backgrounds/homepage/hero.bg.webp")_left_center_/_100%_100%_no-repeat]
    [mask-image:linear-gradient(to_right,_#000_68%,_transparent),_linear-gradient(to_bottom,_#000_48%,_transparent_98%)]
    [mask-composite:intersect] pointer-events-none
    max-md:w-full max-md:h-76 max-md:opacity-[.63] max-md:[background-size:cover]
    max-md:[mask-image:linear-gradient(to_bottom,_#000_10%,_transparent_95%)]
  `,
  frame: `
    relative [border:1px_solid_#795626a6] rounded-[2rem] bg-[#f5d8a51c]
    [box-shadow:inset_0_0_0_4px_#f4d5a24d,_inset_0_0_0_5px_#79562663]
    [&::before]:[content:"❦"_/_""] [&::before]:absolute [&::before]:z-1 [&::before]:[inset-block-start:0]
    [&::before]:start-[50%] [&::before]:[translate:50%_-55%] [&::before]:grid [&::before]:place-items-center
    [&::before]:w-[2.7rem] [&::before]:h-[2.1rem] [&::before]:[border:1px_solid_#795626a6]
    [&::before]:rounded-[50%_50%_32%_32%]
    [&::before]:[background:#e8c797_url("/backgrounds/bg.webp")_center_/_22rem_auto] [&::before]:text-[#785221]
    [&::before]:[font:1.65rem_/_1_Georgia,_serif]
  `,
  benefits: `
    [margin-block-start:1.5rem]
    lg:[&::after]:content-[''] lg:[&::after]:absolute lg:[&::after]:start-[-2.3rem]
    lg:[&::after]:inset-y-[.7rem] lg:[&::after]:w-px
    lg:[&::after]:[background:linear-gradient(transparent,_#795626a6_20%_47%,_transparent_47%_53%,_#795626a6_53%_80%,_transparent)]
  `,
  castle: `
    h-24 mx-[-1.15rem] bg-[url(/side-pics/about-pp.webp)] bg-position-[center_23%]
    bg-size-[100%_auto] bg-no-repeat
    [filter:sepia(1)_saturate(.65)] mix-blend-multiply
    [mask-image:linear-gradient(to_bottom,_transparent,_#000_22%_76%,_transparent)]
  `,
};
