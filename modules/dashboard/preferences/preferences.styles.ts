export const styles = {
  panelGrid: `
    grid gap-4
    min-[70rem]:grid-cols-[minmax(0,_1.16fr)_minmax(0,_1fr)] min-[70rem]:gap-6
  `,
  method: `
    grid grid-cols-[auto_minmax(0,_1fr)_auto] items-center gap-[.6rem] min-h-20 [border:1px_solid_#9274464d]
    rounded-[1rem] bg-[#fff3dc35] [padding:.65rem_.75rem] cursor-pointer
    [transition:background-color_160ms_ease,_border-color_160ms_ease]
    hover:border-[#72754c]
    [&:has(:checked)]:border-[#535a35] [&:has(:checked)]:bg-[#7e81512b]
    [&:has(:focus-visible)]:[outline:2px_solid_#535a35] [&:has(:focus-visible)]:outline-offset-[3px]
    [&:has(:disabled)]:cursor-wait
    min-[70rem]:gap-[.85rem] min-[70rem]:min-h-24 min-[70rem]:px-4
    max-sm:gap-[.4rem] max-sm:px-2
  `,
  methodArtwork: `
    relative w-[clamp(2.4rem,_7vw,_4.5rem)] aspect-square
    [&_img]:[border:none] [&_img]:object-contain [&_img]:[outline:none]
  `,
};
