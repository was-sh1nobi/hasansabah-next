import { useState } from "react";
import { Checkbox } from "@/modules/shared/ui/checkbox/checkbox";
import { RadioPillGroup } from "@/modules/shared/ui/radio-pill-group/radio-pill-group";
import type { RangeValue } from "@/modules/shared/ui/range-slider/range-slider";
import { SHOP_FILTER_GROUPS, SHOP_PRICE_RANGE, SHOP_PRODUCTS } from "./shop.data";
import { ShopIcon } from "./shop.icons";
import { ShopPriceFilter } from "./shop.price-filter";
import { styles } from "./shop.styles";

export type ShopFacet = (typeof SHOP_FILTER_GROUPS)[number]["name"];
export type ShopFacets = Record<ShopFacet, string[]>;

type Props = {
  query: string;
  onQueryChange: (value: string) => void;
  facets: ShopFacets;
  onToggle: (name: ShopFacet, value: string) => void;
  onWeightChange: (value: string) => void;
  price: RangeValue;
  onPriceChange: (value: RangeValue) => void;
  hasPrices: boolean;
  availableOnly: boolean;
  onAvailableChange: (value: boolean) => void;
  hasFilters: boolean;
  onClear: () => void;
};

const number = new Intl.NumberFormat("fa-IR");

export function ShopFilters(props: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <aside className={styles.filters} aria-label="فیلتر محصولات">
      <button type="button" className={styles.filtersToggle} aria-expanded={expanded} aria-controls="shop-filters" onClick={() => setExpanded(!expanded)}>فیلتر محصولات</button>
      <div id="shop-filters" className={styles.filtersBody} data-expanded={expanded}>
        <label className={styles.search}>
          <ShopIcon name="search" />
          <input type="search" value={props.query} placeholder="جست‌وجو در محصولات…" aria-label="جست‌وجو در محصولات" onChange={(event) => props.onQueryChange(event.target.value)} />
        </label>
        <div className={styles.activeFilters}>
          <div className={styles.filterHeading}>
            <strong>فیلترهای فعال</strong>
            <button type="button" onClick={props.onClear} disabled={!props.hasFilters}>پاک کردن همه</button>
          </div>
          <div className={styles.chips}>
            {SHOP_FILTER_GROUPS.flatMap(({ name, options }) => options.filter(({ value }) => props.facets[name].includes(value)).map(({ value, label }) => (
              <button type="button" key={`${name}-${value}`} onClick={() => props.onToggle(name, value)} aria-label={`حذف فیلتر ${label}`}>{label} <span aria-hidden="true">×</span></button>
            )))}
            {props.availableOnly && <button type="button" onClick={() => props.onAvailableChange(false)} aria-label="حذف فیلتر کالاهای قابل سفارش">قابل سفارش <span aria-hidden="true">×</span></button>}
            {(props.price[0] !== SHOP_PRICE_RANGE.min || props.price[1] !== SHOP_PRICE_RANGE.max) && (
              <button type="button" onClick={() => props.onPriceChange([SHOP_PRICE_RANGE.min, SHOP_PRICE_RANGE.max])} aria-label="حذف فیلتر محدوده قیمت">محدوده قیمت <span aria-hidden="true">×</span></button>
            )}
          </div>
        </div>
        {SHOP_FILTER_GROUPS.map(({ name, title, options }) => (
          <details className={styles.filterGroup} open key={name}>
            <summary>{title}</summary>
            {name === "weight" ? (
              <div className={styles.options}>
                <RadioPillGroup
                  compact
                  name="shop-weight"
                  legend={title}
                  options={[{ id: "", label: "همه" }, ...options.map(({ value, label }) => ({ id: value, label }))]}
                  value={props.facets.weight[0] ?? ""}
                  onChange={props.onWeightChange}
                />
              </div>
            ) : (
              <div className={styles.options}>
                {options.map(({ value, label }) => (
                  <div className={styles.option} key={value}>
                    <Checkbox label={label} name={name} value={value} checked={props.facets[name].includes(value)} onChange={() => props.onToggle(name, value)} />
                    <small>{number.format(SHOP_PRODUCTS.filter((product) => product[name] === value).length)}</small>
                  </div>
                ))}
              </div>
            )}
          </details>
        ))}
        <ShopPriceFilter value={props.price} onChange={props.onPriceChange} available={props.hasPrices} />
        <label className={styles.available}>
          <input type="checkbox" role="switch" checked={props.availableOnly} onChange={(event) => props.onAvailableChange(event.target.checked)} />
          فقط کالاهای قابل سفارش
        </label>
      </div>
    </aside>
  );
}
