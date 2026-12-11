import Link from "next/link";

type Props = {
  label?: string;
  href?: string;
};

/**
 * Primary call-to-action used on the homepage hero.
 * Rounded, dark-olive pill with a leading chevron.
 */
export function HomepageCta({
  label = "مشاهده محصولات",
  href = "/shop",
}: Props) {
  return (
    <Link
      href={href}
      className="group border-olive-dark/40 bg-olive-dark text-cream hover:bg-olive inline-flex items-center gap-3 rounded-full border px-7 py-3 text-sm font-medium shadow-[0_10px_30px_-12px_rgba(28,32,21,0.8)] transition-all duration-300 hover:gap-4"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
      >
        <path d="m14 6-6 6 6 6" />
      </svg>
      <span>{label}</span>
    </Link>
  );
}
