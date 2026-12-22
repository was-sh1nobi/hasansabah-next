"use client";

import Link from "next/link";
import { useState } from "react";
import type { RangeValue } from "@/modules/shared/ui/range-slider/range-slider";
import { ShopCatalogActions } from "./shop.catalog-actions";
import { SHOP_FILTER_GROUPS, SHOP_PRICE_RANGE, SHOP_PRODUCTS } from "./shop.data";
import { useFavoritesView, useShopFavorites } from "./shop.favorites";
import { ShopFilters, type ShopFacet, type ShopFacets } from "./shop.filters";
import { ShopProductCard } from "./shop.product-card";
import { styles } from "./shop.styles";

const emptyFacets: ShopFacets = { category: [], weight: [], region: [] };
const fullPrice: RangeValue = [SHOP_PRICE_RANGE.min, SHOP_PRICE_RANGE.max];
const hasPrices = SHOP_PRODUCTS.some(({ price }) => price !== undefined);
const number = new Intl.NumberFormat("fa-IR");

function normalize(value: string) {
  return value.trim().replace(/‌/g, " ").replace(/ي/g, "ی").replace(/ك/g, "ک")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)));
}

export function ShopCatalog() {
  const [query, setQuery] = useState("");
  const [facets, setFacets] = useState<ShopFacets>(emptyFacets);
  const [price, setPrice] = useState<RangeValue>(fullPrice);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sort, setSort] = useState("featured");
  const favorites = useShopFavorites();
  const favoritesOnly = useFavoritesView();
  const term = normalize(query);
  const searchWords = term ? term.split(/\s+/) : [];
  const narrowedPrice = price[0] !== fullPrice[0] || price[1] !== fullPrice[1];
  const hasFilters = Boolean(term || availableOnly || narrowedPrice || Object.values(facets).some((values) => values.length));
  const results = SHOP_PRODUCTS.filter((product) => {
    const searchable = normalize(`${product.name} ${product.weightLabel}`);
    return (
      (!favoritesOnly || favorites.includes(product.id)) &&
      (!availableOnly || product.inStock !== false) &&
      (!narrowedPrice || (product.price !== undefined && product.price >= price[0] && product.price <= price[1])) &&
      SHOP_FILTER_GROUPS.every(({ name }) => facets[name].length === 0 || facets[name].includes(product[name])) &&
      searchWords.every((word) => searchable.includes(word))
    );
  });

  if (sort === "price") {
    results.sort((a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER));
  } else if (sort === "weight") {
    results.sort((a, b) => Number(a.weight) - Number(b.weight));
  }

  function clearFilters() {
    setQuery("");
    setFacets(emptyFacets);
    setPrice(fullPrice);
    setAvailableOnly(false);
  }

  function toggleFacet(name: ShopFacet, value: string) {
    setFacets((current) => ({
      ...current,
      [name]: current[name].includes(value) ? current[name].filter((entry) => entry !== value) : [...current[name], value],
    }));
  }

  return (
    <section id="catalog" className={styles.catalog} aria-label="محصولات برنج حسن صباح">
      <ShopFilters
        query={query}
        onQueryChange={setQuery}
        facets={facets}
        onToggle={toggleFacet}
        onWeightChange={(weight) => setFacets((current) => ({ ...current, weight: weight ? [weight] : [] }))}
        price={price}
        onPriceChange={setPrice}
        hasPrices={hasPrices}
        availableOnly={availableOnly}
        onAvailableChange={setAvailableOnly}
        hasFilters={hasFilters}
        onClear={clearFilters}
      />
      <div id="favorites" className={styles.results}>
        <div className={styles.toolbar}>
          <nav aria-label="مسیر صفحه" className={styles.breadcrumb}>
            <Link href="/">خانه</Link><span aria-hidden="true">/</span><span aria-current="page">فروشگاه</span>
          </nav>
          <p role="status">{number.format(results.length)} محصول{favoritesOnly ? " در علاقه‌مندی‌ها" : " پیدا شد"}</p>
          <label className={styles.sort}>
            <span>مرتب‌سازی</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="featured">پیشنهاد فروشگاه</option>
              <option value="weight">کمترین وزن</option>
              <option value="price" disabled={!hasPrices}>کمترین قیمت</option>
            </select>
          </label>
          <ShopCatalogActions favoritesOnly={favoritesOnly} />
        </div>
        {results.length ? (
          <ul className={styles.products} aria-label="فهرست محصولات">
            {results.map((product) => (
              <li key={product.id}>
                <ShopProductCard product={product} favorite={favorites.includes(product.id)} />
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.empty}>
            <p>{favoritesOnly && !hasFilters ? "هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌اید." : "محصولی با این فیلترها پیدا نشد."}</p>
            {hasFilters && <button type="button" onClick={clearFilters}>پاک کردن فیلترها</button>}
            {favoritesOnly && <a href="#catalog">مشاهدهٔ همهٔ محصولات</a>}
          </div>
        )}
      </div>
    </section>
  );
}
