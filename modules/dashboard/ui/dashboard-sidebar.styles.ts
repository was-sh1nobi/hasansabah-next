import animations from "./dashboard-sidebar.animations.module.css";

export const styles = {
  card: `${animations.card} relative isolate overflow-hidden
    [&::before]:absolute [&::before]:-z-1 [&::before]:[inset:0_auto_0_0] [&::before]:w-[52%]
    [&::before]:[background:url("/images/dashboard/sidebar-ornament.webp")_left_center_/_cover_no-repeat]
    [&::before]:[mask-image:linear-gradient(to_right,_#000_55%,_transparent)] [&::before]:opacity-[0]
    [&::before]:pointer-events-none [&::before]:content-['']
    [&_>_svg]:text-cream`,
  activeCard: `${animations.activeCard}
    aria-[current=page]:border-[#b28e4b] bg-[#423e21] [box-shadow:inset_0_0_0_1px_#d5b67430]
    text-[#f5e4b8] font-bold [&[aria-current=page]::before]:opacity-[0.48]
    [&[aria-current=page]_>_svg]:text-[#d7b36a]`,
};
