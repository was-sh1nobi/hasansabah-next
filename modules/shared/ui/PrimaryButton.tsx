import Link from "next/link";

type Props = {
  href?: string;
  label?: string;
};

/** Dark-olive pill CTA, with a leading chevron. */
export function PrimaryButton({ href = "/404", label = "404 Page" }: Props) {
  return (
    <Link
      href={href}
      className="group border-olive-dark/40 bg-olive-dark text-cream hover:bg-olive inline-flex items-center gap-3 rounded-full border px-7 py-3 text-sm font-medium shadow-[0_10px_30px_-12px_rgba(28,32,21,0.8)] transition-all duration-300 hover:gap-4"
    >

      <span>{label}</span>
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
    </Link>
  );
}
