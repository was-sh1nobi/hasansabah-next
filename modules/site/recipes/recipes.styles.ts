export const styles = {
  showcase: `
    w-[min(74.5rem,_calc(100%_-_2rem))] mx-auto py-[clamp(7rem,_11vw,_9.5rem)_40px] text-[#2c261d]
    [&_button:focus-visible]:[outline:2px_solid_#927140] [&_button:focus-visible]:outline-offset-[2px]
    lg:w-[min(74.5rem,_calc(100%_-_min(24vw,_18rem)))]
  `,
  hero: `
    grid items-center gap-[clamp(0.9rem,_1.9vw,_1.5rem)]
    min-[44rem]:grid-cols-2
  `,
  heroCopy: `
    relative isolate self-stretch min-w-0 p-[clamp(0.9rem,_1.65vw,_1.5rem)] [border:1px_solid_#c5a170]
    rounded-[0.7rem] [background:linear-gradient(145deg,_#fcf1da,_#faecd1)]
    [box-shadow:inset_0_0_0_2px_#e2c99a57,_0_3px_8px_#72512d23]
    [&::before]:absolute [&::before]:-z-1 [&::before]:pointer-events-none [&::before]:content-['']
    [&::before]:inset-[0.35rem] [&::before]:[border:1px_solid_transparent]
    [&::before]:[border-image:url("/images/dashboard/overview-card-frame.webp")_245_/_2.85rem_stretch]
    [&::before]:[clip-path:polygon(0_0,_4.4rem_0,_0_4.4rem)] [&::before]:opacity-[0.67]
    [&::after]:absolute [&::after]:-z-1 [&::after]:pointer-events-none [&::after]:content-['']
    [&::after]:[inset-block-end:0] [&::after]:end-0 [&::after]:w-24 [&::after]:h-20
    [&::after]:[background:url("/images/heritage/rice-panicles.webp")_center_bottom_/_contain_no-repeat]
    [&::after]:mix-blend-multiply [&::after]:opacity-[0.26]
    [&::after]:[mask-image:radial-gradient(ellipse_at_38%_80%,_#000_28%,_transparent_76%)]
    [&_h1]:text-[clamp(1.35rem,_2.25vw,_2.1rem)] [&_h1]:font-[850] [&_h1]:leading-[1.35]
  `,
  eyebrow: `
    flex items-center gap-[0.45rem] [margin-block-end:0.3rem] text-[#4a4b31] text-[0.78rem] font-[750]
    [&::after]:w-[clamp(1.75rem,_6vw,_4rem)] [&::after]:h-px
    [&::after]:[background:linear-gradient(to_left,_#b99559,_transparent)] [&::after]:content-['']
  `,
  subtitle: "[margin-block-start:0.22rem] text-[#514733] text-[0.85rem] font-[650]",
  facts: `
    flex flex-wrap gap-[0.35rem] [margin-block:0.65rem_0.45rem] list-none
    [&_li]:[border:1px_solid_#cdb388ad] [&_li]:rounded-[0.3rem] [&_li]:bg-[#eedebc] [&_li]:text-[#524124]
    [&_li]:text-[0.69rem] [&_li]:font-[650] [&_li]:leading-[1.45] [&_li]:[padding:0.1rem_0.34rem]
  `,
  riceLabel: `
    [border:1px_solid_#cdb388ad] rounded-[0.3rem] bg-[#eedebc] text-[#524124] text-[0.69rem] font-[650]
    leading-[1.45] [padding:0.08rem_0.3rem]
  `,
  description: "[margin-block-end:0.65rem] text-[#4e412e] text-[0.79rem] leading-[1.75]",
  heroImage: "block w-full h-auto [border:0] [outline:0] object-contain",
  recipeButton: `
    tw-recipes-recipeButton
    inline-flex w-fit min-h-[1.8rem] items-center justify-center gap-2 [padding:0.25rem_0.75rem] rounded-full
    bg-[#333c25] text-[#fff0cb] text-[0.73rem] font-[750] leading-[1.45] cursor-pointer
    [transition:background-color_160ms_ease]
    hover:bg-[#505a37]
    [&_span]:text-[#dbb878] [&_span]:text-[1.3rem] [&_span]:leading-[0.8]
    motion-reduce:transition-none
    disabled:opacity-[0.6] disabled:cursor-default
  `,
  catalog: "[margin-block-start:clamp(1rem,_2vw,_1.6rem)]",
  toolbar: "flex flex-wrap items-center justify-between [gap:0.6rem_1rem] [margin-block-end:0.85rem]",
  categories: `
    flex flex-wrap gap-[0.35rem]
    [&_button]:relative [&_button]:[padding:0.3rem_0.55rem] [&_button]:[border:1px_solid_#b6945c]
    [&_button]:rounded-[0.3rem] [&_button]:bg-[#f5e5c4]
    [&_button]:[box-shadow:inset_0_0_0_2px_#fff2d6,_inset_0_0_0_3px_#c9ab7f7d] [&_button]:text-[#493c27]
    [&_button]:text-[0.72rem] [&_button]:font-[750] [&_button]:cursor-pointer
    [&_button:hover]:bg-[#ecdbb7]
    [&_button[aria-pressed="true"]]:border-[#66694a] [&_button[aria-pressed="true"]]:bg-[#e9e4ca]
    [&_button[aria-pressed="true"]]:text-[#333c25]
  `,
  search: `
    flex [flex:0_1_16rem] items-center gap-[0.4rem] min-w-0 min-h-8 px-[0.65rem] [border:1px_solid_#c4a572]
    rounded-full bg-[#fff5e0] text-[#675230]
    [&_svg]:w-[0.95rem] [&_svg]:h-[0.95rem]
    [&_input]:w-full [&_input]:min-w-0 [&_input]:py-[0.3rem] [&_input]:[background:transparent]
    [&_input]:text-[#342b1e] [&_input]:text-[0.75rem]
    [&_input:focus-visible]:[outline:none]
    focus-within:[outline:2px_solid_#927140] focus-within:outline-offset-[2px]
  `,
  cards: `
    grid gap-[clamp(0.7rem,_1.5vw,_1.2rem)] list-none
    [&_>_li]:min-w-0
    min-[44rem]:grid-cols-3
  `,
  card: `
    tw-recipes-card
    grid h-full min-h-[7.8rem] grid-cols-[minmax(0,_1fr)_40%] overflow-hidden [border:1px_solid_#c8a576a8]
    rounded-[0.6rem] bg-[#fbf0d9] [box-shadow:0_3px_8px_#72512d26]
  `,
  cardCopy: `
    tw-recipes-cardCopy
    grid content-start justify-items-start gap-[0.28rem] min-w-0 [padding:0.7rem_0.6rem]
    [&_h2]:text-[clamp(0.78rem,_1.12vw,_0.96rem)] [&_h2]:font-extrabold [&_h2]:leading-[1.45]
    [&_.tw-recipes-recipeButton]:[margin-block-start:0.15rem] [&_.tw-recipes-recipeButton]:px-[0.6rem]
    [&_.tw-recipes-recipeButton]:text-[0.66rem]
    [&_h3]:text-[clamp(0.74rem,_1vw,_0.9rem)] [&_h3]:font-extrabold [&_h3]:leading-[1.45]
  `,
  time: "text-[#625136] text-[0.66rem]",
  cardImage: `
    relative min-h-full bg-[#e8cfaa]
    [clip-path:polygon(3%_0,_100%_0,_100%_100%,_2%_100%,_3%_89%,_0_82%,_2%_72%,_0_62%,_3%_51%,_0_40%,_3%_30%,_1%_17%)]
    [&_img]:object-cover
  `,
  empty: "p-4 [border:1px_solid_#c8a576a8] rounded-[0.6rem] bg-[#fbf0d9] text-[0.85rem]",
  dialog: `
    fixed inset-0 w-[min(39rem,_calc(100%_-_2rem))] max-h-[85dvh] m-auto p-[clamp(1rem,_3vw,_1.6rem)]
    overflow-auto [border:1px_solid_#b99763] rounded-[0.9rem] bg-[#fff4dc] text-[#342b1e]
    [box-shadow:0_10px_40px_#271c14a6] text-[0.9rem] leading-[1.75]
    [&::backdrop]:bg-[#251d13a6]
    [&_h3]:font-extrabold [&_h3]:[margin-block-start:0.75rem]
    [&_:is(ul,_ol)]:ps-5
    [&_ul]:list-disc
    [&_ol]:list-decimal
  `,
  dialogHeader: `
    flex items-center justify-between gap-4 [margin-block-end:0.55rem]
    [&_h2]:font-extrabold [&_h2]:text-[1.2rem]
  `,
  close: "px-[0.4rem] text-[#694d2b] text-[1.6rem] cursor-pointer",
  lower: `
    grid w-[min(74.5rem,_calc(100%_-_2rem))] gap-y-[40px] mx-auto [padding-block-end:clamp(1.6rem,_3.5vw,_3rem)]
    text-[#2c261d]
    [&_:is(button,_a):focus-visible]:[outline:2px_solid_#927140]
    [&_:is(button,_a):focus-visible]:outline-offset-[2px]
    lg:w-[min(74.5rem,_calc(100%_-_min(24vw,_18rem)))]
  `,
  lowerHeading: `
    tw-recipes-lowerHeading
    flex items-center justify-center gap-[clamp(0.35rem,_1.1vw,_0.75rem)] [margin-block-end:0.7rem] text-center
    [&_h2]:text-[clamp(0.95rem,_1.5vw,_1.28rem)] [&_h2]:font-[850] [&_h2]:leading-[1.5]
  `,
  flourish: `
    flex items-center text-[#ac854b] opacity-[0.76]
    [&::before]:w-[clamp(0.35rem,_3vw,_2.4rem)] [&::before]:h-px
    [&::before]:[background:linear-gradient(90deg,_transparent,_currentColor)] [&::before]:content-['']
    last:[transform:scaleX(-1)]
    [&_svg]:w-[clamp(0.9rem,_2.2vw,_1.65rem)] [&_svg]:h-[0.8rem]
  `,
  articlePanel: `
    min-w-0 p-[clamp(0.7rem,_1.5vw,_1.2rem)] [border:1px_solid_#c5a170] rounded-[0.7rem]
    [background:linear-gradient(142deg,_#fcf1da,_#faecd1)]
    [box-shadow:inset_0_0_0_2px_#e2c99a45,_0_3px_8px_#72512d23]
  `,
  articleHeader: `
    grid justify-items-center gap-[0.45rem] [margin-block-end:0.75rem]
    [&_.tw-recipes-lowerHeading]:[margin-block-end:0]
    min-[44rem]:grid-cols-[1fr_auto_1fr] min-[44rem]:items-center
    min-[44rem]:[&_.tw-recipes-lowerHeading]:col-start-2
    min-[44rem]:[&_.tw-recipes-outlineAction]:justify-self-end
  `,
  outlineAction: `
    tw-recipes-outlineAction
    w-fit min-h-[1.8rem] [padding:0.2rem_0.65rem] [border:1px_solid_#bba175] rounded-full bg-[#faedce]
    text-[#493b26] text-[0.69rem] leading-[1.4] font-bold cursor-pointer
    hover:bg-[#ecd8b2]
  `,
  articleCards: `
    grid gap-[clamp(0.6rem,_1.15vw,_1rem)] list-none
    [&_>_li]:min-w-0
    [&_.tw-recipes-card]:min-h-[6.35rem] [&_.tw-recipes-card]:grid-cols-[minmax(0,_1fr)_36%]
    [&_.tw-recipes-card]:bg-[#fff5e0] [&_.tw-recipes-card]:shadow-none
    [&_.tw-recipes-cardCopy]:[padding:0.45rem_0.5rem]
    [&_.tw-recipes-cardCopy_p]:text-[#4e412e] [&_.tw-recipes-cardCopy_p]:text-[0.68rem]
    [&_.tw-recipes-cardCopy_p]:leading-[1.5]
    [&_.tw-recipes-cardCopy_.tw-recipes-recipeButton]:min-h-[1.55rem]
    [&_.tw-recipes-cardCopy_.tw-recipes-recipeButton]:px-[0.55rem]
    min-[44rem]:grid-cols-3
  `,
  featuredProduct: `
    max-w-108 mx-auto [&.tw-recipes-card]:min-h-34 [&.tw-recipes-card]:bg-[#fff5e0]
    [&_.tw-recipes-cardCopy]:content-center [&_.tw-recipes-cardCopy]:gap-[0.4rem] [&_.tw-recipes-cardCopy]:p-3
  `,
  productPrice: "text-[#38291b] text-[0.82rem] font-extrabold",
  productImage: `
    [clip-path:none]! bg-[#e8cfaa55]!
    [&_img]:p-[0.35rem] [&_img]:object-contain!
  `,
  cartLink: "text-[#414b2b] text-[0.7rem] underline",
  benefits: `
    grid grid-cols-2 gap-[0.8rem] [margin-block-start:0.9rem] text-center list-none
    [&_p]:[margin-block-start:0.4rem] [&_p]:text-[#423624] [&_p]:text-[0.76rem] [&_p]:font-[750]
    min-[44rem]:grid-cols-4
  `,
  benefitImage: `
    relative w-22 max-w-full h-[3.45rem] mx-auto mix-blend-multiply
    [&_img]:object-contain
  `,
  guideDialog: "w-[min(70rem,_calc(100%_-_2rem))]",
  articleText: `
    grid gap-4 
    [&_article]:grid [&_article]:gap-[0.45rem]
    [&_article_+_article]:[padding-block-start:0.85rem]
    [&_article_+_article]:[border-block-start:1px_solid_#d5b884]
    [&_h3]:[margin-block-start:0]
  `,
};
