import { HomepageOrnament } from "./homepage.divider";

export function HomepageJourney() {
  return (
    <section
      aria-labelledby="journey-title"
      className="text-ink px-6 py-16 md:px-10 md:py-24"
    >
      <div className="border-olive-dark/30 mx-auto max-w-5xl border-y py-2">
        <div className="border-olive-dark/15 border-y py-10 md:py-16">
          <header className="px-2 text-center">
            <p className="text-ink-muted text-sm">حسن صباح · برنج اصل ایرانی</p>
            <h2
              id="journey-title"
              className="font-display mt-6 text-4xl leading-relaxed md:text-6xl"
            >
              از شالیزار تا سفره‌های شما
            </h2>
            <div className="text-ink-muted mt-6 flex justify-center">
              <HomepageOrnament />
            </div>
          </header>

          <div className="mx-auto mt-10 grid max-w-4xl gap-8 px-2 md:mt-12 md:grid-cols-[1fr_2fr] md:gap-12 md:px-8">
            <aside className="border-olive-dark/30 border-s ps-6 md:self-start">
              <p className="font-display text-2xl leading-relaxed md:text-3xl">
                روزی در شالیزار،
                <br />
                روزی بر سر سفره
              </p>
              <p className="text-ink-muted mt-4 text-sm leading-8">
                حکایت برنج، از دامنه‌های الموت تا آشپزخانه‌های ما
              </p>
            </aside>

            <div className="text-ink/85 space-y-6 text-base leading-9 md:text-lg md:leading-10">
              <p>
                قصه از شالیزار شروع می‌شود؛ از پاهایی در آب و دست‌هایی که نشا
                می‌کارند. کشاورز چشم به زمین دارد و به آسمان، تا خوشه‌ها برسند و
                وقت درو از راه بیاید. پشت هر مشت برنج، یک فصل کار و چشم‌انتظاری
                است.
              </p>
              <p>
                حاصل آن روزها به خانه می‌رسد. برنج را پاک می‌کنیم، می‌شوییم و
                می‌گذاریم خیس بخورد. بعد، صدای جوشیدن آب است و انتظار دم کشیدن؛
                همان رسم آشنایی که از بزرگ‌ترها یاد گرفته‌ایم.
              </p>
              <p>
                سرِ سفره، قصه کامل می‌شود؛ با دیسی از برنج، ته‌دیگی که
                دست‌به‌دست می‌شود و اهل خانه که دور هم نشسته‌اند. حسن صباح را
                برای همین سفره‌ها می‌خواهیم؛ برای عطر برنج ایرانی و طعم غذای
                خانه.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
