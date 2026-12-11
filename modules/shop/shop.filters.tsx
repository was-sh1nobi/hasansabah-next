"use client";

import { Checkbox } from "@/modules/shared/ui/checkbox/checkbox";

import { SHOP_FILTER_GROUPS } from "./shop.data";
import { ShopIcon } from "./shop.icons";
import { ShopPriceFilter } from "./shop.price-filter";

export function ShopFilters() {
  return (
    <aside
      className="border-olive/30 border-b pb-6 lg:border-e lg:border-b-0 lg:pe-4 lg:pb-0 min-[75rem]:pe-6"
      aria-labelledby="shop-filters-title"
    >
      <details open className="group/filters">
        <summary className="focus-visible:outline-olive flex cursor-pointer list-none items-center justify-between focus-visible:outline-2 focus-visible:outline-offset-4 lg:block [&::-webkit-details-marker]:hidden">
          <h2
            id="shop-filters-title"
            className="font-display text-3xl leading-[1.4]"
          >
            فیلتر محصولات
          </h2>
          <span
            className="me-2 block size-2 rotate-45 border-e border-b group-open/filters:rotate-225 lg:hidden"
            aria-hidden="true"
          />
        </summary>
        <form
          className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 sm:gap-6 lg:block"
          onSubmit={(event) => event.preventDefault()}
        >
          <label className="bg-cream/30 focus-within:bg-cream/55 col-span-full flex items-center gap-2 rounded-full border-none px-3.5 py-2.5 transition-colors duration-160 outline-none">
            <span className="sr-only">جستجو در محصولات</span>
            <input
              type="search"
              name="search"
              placeholder="جستجو در محصولات…"
              className="placeholder:text-ink-muted w-full min-w-0 appearance-none border-none bg-transparent text-base leading-[1.8] shadow-none outline-none placeholder:opacity-100 focus-visible:outline-none sm:text-sm [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden [&::-webkit-search-results-button]:hidden [&::-webkit-search-results-decoration]:hidden"
            />
            <ShopIcon name="search" />
          </label>
          {SHOP_FILTER_GROUPS.map((group) => (
            <fieldset
              className="border-olive/35 m-0 w-full min-w-0 border-0 border-t p-0 lg:mt-6"
              key={group.name}
            >
              <legend className="font-display pe-3 text-[22px] sm:text-[23px]">
                {group.title}
              </legend>
              <div className="mt-2 grid gap-2 text-[15px]">
                {group.options.map((option) => (
                  <Checkbox
                    key={option.value}
                    name={group.name}
                    value={option.value}
                    label={option.label}
                  />
                ))}
              </div>
            </fieldset>
          ))}
          <ShopPriceFilter />
        </form>
      </details>
    </aside>
  );
}
