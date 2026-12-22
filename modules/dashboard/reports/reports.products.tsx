import Image from "next/image";
import { HASAN_SABAH_RICE } from "@/modules/shop/shop.data";
import { number } from "./reports.model";
import { styles } from "./reports.styles";

export function ReportProducts({ unitsSold }: { unitsSold: number }) {
  return (
    <section className={styles.panel} aria-labelledby="top-products-title">
      <h2 id="top-products-title" className={styles.heading}>محصولات پرفروش</h2>
      <div className="grid gap-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          {HASAN_SABAH_RICE.image && <div className="relative size-12 shrink-0 overflow-hidden rounded-md border border-[#d7bd94] bg-[#eee1c6]">
            <Image src={HASAN_SABAH_RICE.image} alt="" fill sizes="48px" className="object-contain p-1" />
          </div>}
          <div className="min-w-0 flex-1">
            <h3 className="text-xs font-bold">{HASAN_SABAH_RICE.name}</h3>
            <span className="text-[11px] text-[#756751]">{HASAN_SABAH_RICE.weightLabel}</span>
          </div>
          <strong className="shrink-0 text-xs">{number.format(unitsSold)} فروش</strong>
        </div>
        <progress value={unitsSold > 0 ? 100 : 0} max={100} aria-label="سهم برنج حسن صباح از فروش محصولات" className="h-2 w-full appearance-none overflow-hidden rounded-full bg-[#eadab8] [&::-webkit-progress-bar]:bg-[#eadab8] [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-[#546d42] [&::-moz-progress-bar]:bg-[#546d42]" />
      </div>
    </section>
  );
}
