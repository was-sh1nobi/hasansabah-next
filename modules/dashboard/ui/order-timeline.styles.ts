export const styles = {
  progress: `
    grid grid-cols-[repeat(var(--timeline-steps),minmax(0,1fr))] [margin:.3rem_.85rem_.6rem] p-0 list-none
    [&_li]:relative [&_li]:flex [&_li]:flex-col [&_li]:items-center [&_li]:text-center [&_li]:text-[#a29471]
    [&_li]:gap-[.4rem]
    [&_li:not(:last-child)::after]:content-[''] [&_li:not(:last-child)::after]:absolute
    [&_li:not(:last-child)::after]:start-[50%] [&_li:not(:last-child)::after]:top-[.9rem]
    [&_li:not(:last-child)::after]:w-full [&_li:not(:last-child)::after]:h-[2px]
    [&_li:not(:last-child)::after]:bg-[#cbb990]
    [&_li[data-complete=true]:not([data-current=true])::after]:bg-[#6b7939]
    [&_li_>_span]:z-1 [&_li_>_span]:grid [&_li_>_span]:place-items-center [&_li_>_span]:w-[1.8rem]
    [&_li_>_span]:h-[1.8rem] [&_li_>_span]:[border:1px_solid_#c1a876] [&_li_>_span]:rounded-full
    [&_li_>_span]:bg-[#ecdfc3]
    [&_svg]:w-[1.1rem] [&_svg]:h-[1.1rem]
    [&_li[data-complete=true]]:text-[#4b562c]
    [&_li[data-complete=true]_>_span]:bg-[#657537] [&_li[data-complete=true]_>_span]:text-[#fff1cf]
    [&_li[data-complete=true]_>_span]:border-[#d4be85]
    [&_li[data-current=true]_>_span]:[outline:2px_solid_#a9ac6e]
    [&_li[data-current=true]_>_span]:outline-offset-[2px]
    [&_small]:text-[.6rem]
    [&_time]:text-[.55rem] [&_time]:text-[#84734d]
    max-sm:mx-[.3rem]
    max-sm:[&_small]:text-[.55rem]
  `,
  cancelled: "p-4 text-[#91492b] text-[.8rem]",
};
