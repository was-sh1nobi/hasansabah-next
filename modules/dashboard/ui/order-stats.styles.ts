export const styles = {
  stats: `
    grid grid-cols-4 gap-4
    max-xl:gap-[.6rem]
    max-sm:grid-cols-2
  `,
  stat: `
    flex items-center gap-3 [border:1px_solid_#b88a4e80] rounded-[1.2rem] bg-[#fff0d3a6] [padding:1.1rem_.85rem]
    [box-shadow:0_3px_8px_#8055260a]
    [&[data-active=true]]:border-[#71764599] [&[data-active=true]]:bg-[#b7bc7840]
    [&_dt]:text-[.75rem] [&_dt]:font-bold
    [&_dd]:text-[1.8rem] [&_dd]:leading-[1.3] [&_dd]:font-extrabold [&_dd]:text-[#424a24]
    [&[data-active=true]_.tw-order-stats-medallion]:text-[#60683b]
    [&[data-active=true]_.tw-order-stats-medallion]:border-[#78814c77]
    max-xl:flex-col max-xl:text-center max-xl:gap-[.4rem] max-xl:[padding:.8rem_.4rem]
    max-sm:flex-row max-sm:text-right max-sm:p-[.7rem]
    max-sm:[&_dt]:text-[.65rem]
    max-sm:[&_dd]:text-[1.4rem]
  `,
  medallion: `
    tw-order-stats-medallion
    grid place-items-center shrink-0 w-[2.8rem] h-[2.8rem] [border:3px_double_#c49a5699] rounded-full
    text-[#b2863e] bg-[#efd49c38]
    [&_svg]:w-6 [&_svg]:h-6
    max-sm:w-8 max-sm:h-8
    max-sm:[&_svg]:w-[1.1rem]
  `,
};
