import { SHOP_PRODUCTS } from "./shop.data";
import { ShopFilters } from "./shop.filters";
import { ShopProductCard } from "./shop.product-card";

export function ShopCatalog() {
  return (
    <section
      className="grid grid-cols-1 gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-4 min-[75rem]:grid-cols-[256px_minmax(0,1fr)] min-[75rem]:gap-6"
      aria-label="محصولات برنج حسن صباح"
    >
      <ShopFilters />
      <ul
        className="m-0 grid list-none grid-cols-1 gap-8 self-start p-0 sm:grid-cols-3 sm:gap-0"
        aria-label="فهرست محصولات"
      >
        {SHOP_PRODUCTS.map((product) => (
          <li
            key={product.id}
            className="border-olive/30 min-w-0 pb-8 not-last:border-b last:pb-0 sm:px-3 sm:pb-0 sm:not-last:border-e sm:not-last:border-b-0 min-[75rem]:px-5"
          >
            <ShopProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
