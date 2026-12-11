import { RangeSlider } from "@/modules/shared/ui/range-slider/range-slider";

import { SHOP_PRICE_RANGE } from "./shop.data";

export function ShopPriceFilter() {
  return (
    <fieldset className="border-olive/35 col-span-full m-0 w-full min-w-0 border-0 border-t p-0 lg:mt-6">
      <legend className="font-display pe-3 text-[22px] sm:text-[23px]">
        محدوده قیمت
      </legend>
      <div className="mt-3">
        <RangeSlider
          min={SHOP_PRICE_RANGE.min}
          max={SHOP_PRICE_RANGE.max}
          step={SHOP_PRICE_RANGE.step}
          name="price"
          label="محدوده قیمت برنج"
          minLabel="حداقل قیمت"
          maxLabel="حداکثر قیمت"
          unit="تومان"
        />
      </div>
    </fieldset>
  );
}
