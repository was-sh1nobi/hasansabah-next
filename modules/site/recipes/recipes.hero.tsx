import Image from "next/image";

const HERO_MASK_STYLE = {
  maskImage:
    "linear-gradient(to right, #000 0%, #000 44%, rgba(0,0,0,0.55) 58%, transparent 78%), linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
  WebkitMaskImage:
    "linear-gradient(to right, #000 0%, #000 44%, rgba(0,0,0,0.55) 58%, transparent 78%), linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
} as const;

export function RecipesHero() {
  return (
    <section
      aria-labelledby="recipes-hero-title"
      className="relative flex min-h-[380px] w-full items-center overflow-hidden sm:min-h-[430px] lg:min-h-[500px]"
    >
      {/* Full-width hero image: left subject stays crisp, right & bottom fade into parchment */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={HERO_MASK_STYLE}
      >
        <Image
          src="/backgrounds/recipe-rice-hero.webp"
          alt=""
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover object-[left_bottom]"
        />
      </div>

      {/* Mobile-only soft readability wash behind right-aligned RTL copy */}
      <div
        aria-hidden="true"
        className="from-cream/85 via-cream/55 pointer-events-none absolute inset-0 bg-gradient-to-l to-transparent md:hidden"
      />

      <div className="relative mx-auto w-full max-w-6xl px-6 pt-32 pb-12 md:px-10 md:pt-36 md:pb-16">
        <div className="text-ink ms-0 me-auto w-full max-w-xl text-start md:w-[52%]">
          <div className="text-ink/80 flex items-center justify-center gap-3 text-xs font-medium sm:text-sm md:justify-start">
            <span
              aria-hidden="true"
              className="bg-olive-dark/40 h-px w-12 sm:w-16"
            />
            <span>برنج اصل ایرانی</span>
            <span
              aria-hidden="true"
              className="bg-olive-dark/40 h-px w-12 sm:w-16"
            />
          </div>

          <h1
            id="recipes-hero-title"
            className="font-display mt-3 text-center text-4xl leading-[1.2] sm:text-5xl md:text-start lg:text-[3.5rem]"
          >
            دستور پخت برنج حسن صباح
          </h1>

          <p className="text-ink/85 mt-3 text-center text-base leading-8 sm:text-lg md:text-start md:text-xl">
            پختی متناسب با نوع برنج و سبک پذیرایی شما.
          </p>
        </div>
      </div>
    </section>
  );
}
