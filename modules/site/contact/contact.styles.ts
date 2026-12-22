export const styles = {
  page: `
    w-[min(74.5rem,_calc(100%_-_2rem))] mx-auto py-[clamp(7rem,_11vw,_9.5rem)_clamp(2.5rem,_5vw,_4.5rem)]
    text-[#342d20]
    [&_:is(a,_button,_input,_select,_textarea):focus-visible]:[outline:2px_solid_#94703a]
    [&_:is(a,_button,_input,_select,_textarea):focus-visible]:outline-offset-[2px]
    lg:w-[min(74.5rem,_calc(100%_-_min(24vw,_18rem)))]
  `,
  intro: `
    [margin-block-end:clamp(1.05rem,_2.4vw,_1.8rem)] text-center
    [&_h1]:text-[#303823] [&_h1]:text-[clamp(1.65rem,_3.2vw,_2.7rem)] [&_h1]:font-[850] [&_h1]:leading-[1.35]
    [&_p]:text-[#594b35] [&_p]:text-[clamp(0.78rem,_1.25vw,_0.91rem)] [&_p]:leading-[1.7]
  `,
  divider: "[margin-block:0.3rem_0.4rem] text-[#ac854b]",
  formHeading: `
    [&_p]:text-[#594b35] [&_p]:text-[clamp(0.78rem,_1.25vw,_0.91rem)] [&_p]:leading-[1.7]
    [margin-block-end:0.85rem] text-center
    [&_h2]:[margin-block-end:0.18rem] [&_h2]:text-[#343c26] [&_h2]:text-[clamp(1.12rem,_1.6vw,_1.42rem)]
    [&_h2]:font-[850]
  `,
  layout: `
    grid items-start gap-[clamp(0.9rem,_2.3vw,_1.6rem)]
    min-[54rem]:grid-cols-2
  `,
  formPanel: `
    [border:1px_solid_#c5a170] rounded-[0.68rem] [background:linear-gradient(150deg,_#fbefd5,_#f8e9ca)] min-w-0
    p-[clamp(0.85rem,_2.4vw,_1.7rem)] [box-shadow:0_4px_12px_#825e3030]
  `,
  office: `
    [border:1px_solid_#c5a170] rounded-[0.68rem] bg-[#faedd3] grid gap-[0.6rem] p-[0.6rem]
    min-[29rem]:grid-cols-[minmax(0,_1.3fr)_minmax(0,_1fr)]
    min-[29rem]:[&_.tw-contact-infoItem_+_.tw-contact-infoItem]:ps-[0.55rem]
    min-[29rem]:[&_.tw-contact-infoItem_+_.tw-contact-infoItem]:[border-inline-start:1px_solid_#d5bd946e]
  `,
  infoCard: `
    [border:1px_solid_#c5a170] rounded-[0.68rem] bg-[#faedd3] flex items-center gap-2 min-w-0 p-[0.65rem]
  `,
  form: "grid gap-[0.65rem]",
  field: `
    grid min-w-0 gap-[0.22rem] text-[#392f20] text-[0.77rem] font-[750]
    [&_:is(input,_select,_textarea)]:w-full [&_:is(input,_select,_textarea)]:min-w-0
    [&_:is(input,_select,_textarea)]:min-h-[2.2rem] [&_:is(input,_select,_textarea)]:[padding:0.35rem_0.55rem]
    [&_:is(input,_select,_textarea)]:[border:1px_solid_#baa0779e]
    [&_:is(input,_select,_textarea)]:rounded-[0.43rem] [&_:is(input,_select,_textarea)]:bg-[#fdf2dcbf]
    [&_:is(input,_select,_textarea)]:[box-shadow:inset_0_1px_2px_#94734816]
    [&_:is(input,_select,_textarea)]:text-[#302719] [&_:is(input,_select,_textarea)]:text-[0.85rem]
    [&_:is(input,_select,_textarea)]:font-medium [&_:is(input,_select,_textarea)]:leading-[1.55]
    [&_:is(input,_textarea)::placeholder]:text-[#76664e] [&_:is(input,_textarea)::placeholder]:opacity-[1]
    [&_textarea]:min-h-[4.8rem] [&_textarea]:resize-y
  `,
  fieldPair: `
    grid min-w-0 gap-[0.65rem]
    min-[29rem]:grid-cols-2
  `,
  submit: `
    flex min-h-[2.35rem] items-center justify-center gap-[0.45rem] [padding:0.42rem_0.7rem] rounded-[0.43rem]
    bg-[#333d23] text-[#fff1d2] text-[0.84rem] font-[750] cursor-pointer
    hover:bg-[#4c5533]
    [&_svg]:w-[0.9rem] [&_svg]:h-[0.9rem] [&_svg]:text-[#d6b982]
  `,
  formNote: `
    [margin-block-start:-0.15rem] text-[#635138] text-[0.72rem] text-center
    [&_a]:underline [&_a]:[text-underline-offset:0.18em]
  `,
  error: "[margin-block-start:-0.15rem] text-[#8a3026] text-[0.72rem] text-start",
  info: `
    grid gap-[0.55rem] min-w-0
    [&_:is(h2,_p,_a,_address)]:wrap-anywhere
    [&_h2]:text-[#342b1d] [&_h2]:text-[0.78rem] [&_h2]:font-extrabold
    [&_:is(p,_a,_address)]:text-[#5a4831] [&_:is(p,_a,_address)]:text-[0.75rem]
    [&_:is(p,_a,_address)]:not-italic [&_:is(p,_a,_address)]:leading-[1.4]
    [&_a]:inline-block
    [&_a:hover]:underline [&_a:hover]:[text-underline-offset:0.18em]
  `,
  contactPhoto: "block w-full h-auto",
  infoGrid: `
    grid gap-2
    min-[29rem]:grid-cols-2
  `,
  infoStack: "grid gap-2",
  infoItem: `
    tw-contact-infoItem
    flex items-center gap-2 min-w-0
  `,
  icon: "w-[1.1rem] h-[1.1rem] flex-none text-[#876e46]",
  mapSlot: `
    grid min-h-24 place-content-center justify-items-center gap-[0.35rem] rounded-[0.6rem] bg-[#e6c89841]
    text-[#665234] text-[0.75rem] text-center
  `,
};
