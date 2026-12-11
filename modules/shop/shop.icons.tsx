type Props = { name: "search" | "basket" };

export function ShopIcon({ name }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5 shrink-0"
    >
      {name === "search" ? (
        <>
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m16 16 4 4" />
        </>
      ) : (
        <>
          <path d="M3 9h18l-2 12H5L3 9Z" />
          <path d="m8 9 2-6m6 6-2-6M9 13v4m6-4v4" />
        </>
      )}
    </svg>
  );
}
