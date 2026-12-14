import { RangeSlider, type RangeValue } from "@/modules/shared/ui/range-slider/range-slider";
import { SHOP_PRICE_RANGE } from "./shop.data";
import styles from "./shop.module.css";

export function ShopPriceFilter({ value, onChange, available }: {
  value: RangeValue;
  onChange: (value: RangeValue) => void;
  available: boolean;
}) {
  return (
    <details className={styles.filterGroup} open>
      <summary>محدوده قیمت</summary>
      <RangeSlider
        {...SHOP_PRICE_RANGE}
        value={value}
        onChange={onChange}
        disabled={!available}
        label="محدوده قیمت برنج"
        minLabel="حداقل قیمت"
        maxLabel="حداکثر قیمت"
        unit="تومان"
      />
      {!available && <p className={styles.priceNote}>محصولات با قیمت روز عرضه می‌شوند.</p>}
    </details>
  );
}
