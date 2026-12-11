import Image from "next/image";

import { cn } from "@/modules/shared/utils/cn";

type Props = {
  src?: string;
  alt: string;
  variant?: "hero" | "product";
};

export function ShopImage({ src, alt, variant = "product" }: Props) {
  return (
    <div
      className={cn(
        "min-w-0",
        variant === "hero"
          ? "h-40 sm:h-52"
          : "mx-auto aspect-square h-auto w-full max-w-[400px] sm:aspect-auto sm:h-70 sm:max-w-none lg:h-[clamp(260px,26vw,392px)]",
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          width={variant === "hero" ? 2172 : 800}
          height={variant === "hero" ? 724 : 900}
          loading={variant === "hero" ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 33vw, 100vw"
          className="h-full w-full object-contain"
        />
      ) : (
        <div
          className="border-olive/24 text-ink-muted relative flex h-full items-center justify-center border border-dashed"
          role="img"
          aria-label={alt}
        >
          <span
            aria-hidden="true"
            className="border-olive/45 absolute start-2 top-2 size-6 border-s border-t"
          />
          <span className="text-[13px]">
            {variant === "hero" ? "جای تصویر دکان برنج" : "جای تصویر محصول"}
          </span>
          <span
            aria-hidden="true"
            className="border-olive/45 absolute end-2 bottom-2 size-6 border-e border-b"
          />
        </div>
      )}
    </div>
  );
}
