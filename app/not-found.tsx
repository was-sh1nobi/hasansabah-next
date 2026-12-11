import { SiteShell } from "@/modules/site/layout/site-shell";
import Image from "next/image";
import {PrimaryButton} from "@/modules/shared/ui/PrimaryButton";



function NotFoundContent() {
  return (
    <main
      dir="rtl"
      lang="fa"
      className="flex h-fit w-full flex-col md:flex-row-reverse items-center justify-start px-6 pt-20 md:pt-5 pb-16"
    >
      <div className="h-fit md:h-200 w-200 max-w-full">
        <Image
          src="/side-pics/404page.webp"
          alt="404 side picture"
          width={1374}
          height={1145}
          className="h-full w-full object-contain"
        />
      </div>
      <div className="flex flex-col items-center justify-center text-center gap-5 md:ml-20">
        <h1 className="text-olive-dark text-7xl font-bold  ">404</h1>
        <span className="text-3xl">انگار راه را گم کرده اید!</span>
        <p className="text-xl">
          این راه به مقصد نمی‌رسد.
          <br />
          از راهی دیگر به حسن صباح برگردید.
        </p>
        <PrimaryButton href="/" label="صفحه اصلی" />
        <button className="text-olive-dark underline-offset-3 underline text-lg cursor-pointer hover:scale-102 transition-all" type="button">مشاهده محصولات</button>
      </div>
    </main>
  );
}

export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundContent />
    </SiteShell>
  );
}
