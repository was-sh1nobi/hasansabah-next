export const styles = {
  container: "@container/overview-stats",
  stats: `
    grid grid-cols-2 gap-[0.65rem]
    @min-[38rem]/overview-stats:grid-cols-4 @min-[38rem]/overview-stats:gap-[clamp(0.65rem,_1.65cqi,_1rem)]
    @max-[15rem]/overview-stats:grid-cols-1
  `,
  card: `
    relative grid content-center gap-1 [min-inline-size:0] [min-block-size:5.4rem]
    [padding:0.85rem_clamp(0.65rem,_2.4cqi,_1.35rem)] [border:1px_solid_#c39b60a8] rounded-[0.55rem]
    [background:linear-gradient(160deg,_#f8e8c8,_#fff4dc_58%,_#f6e5c4)]
    [box-shadow:inset_0_0_0_2px_#c59c5b20,_0_3px_6px_#79511f24]
    [&::before]:absolute [&::before]:inset-[3px] [&::before]:[border:1px_solid_transparent]
    [&::before]:[border-image:url("/images/dashboard/overview-card-frame.webp")_245_/_1.55rem_stretch]
    [&::before]:opacity-[0.65] [&::before]:pointer-events-none [&::before]:content-['']
    [&_dt]:flex [&_dt]:items-center [&_dt]:gap-[0.35rem] [&_dt]:text-[#4a422d] [&_dt]:text-[0.72rem]
    [&_dt]:font-semibold [&_dt]:leading-[1.45]
    [&_svg]:flex-none [&_svg]:w-4 [&_svg]:h-4 [&_svg]:text-[#494f31]
    [&_dd]:text-[#252319] [&_dd]:text-[clamp(0.92rem,_3.2cqi,_1.25rem)] [&_dd]:font-extrabold
    [&_dd]:leading-[1.45] [&_dd]:wrap-anywhere
    @min-[38rem]/overview-stats:[min-block-size:5.65rem]
    @min-[38rem]/overview-stats:px-[clamp(0.8rem,_2.1cqi,_1.35rem)]
  `,
};
