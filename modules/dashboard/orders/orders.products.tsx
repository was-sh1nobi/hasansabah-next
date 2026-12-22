import Image from "next/image";
import type { Order } from "@/modules/dashboard/model";
import { findOrderProduct, number } from "./orders.model";
import { styles } from "./orders.styles";

export function OrderProducts({ order }: { order: Order }) {
  if (!order.items?.length) return <span className="text-[#756751]">جزئیات محصول ثبت نشده</span>;
  return (
    <div className="grid gap-1.5">
      {order.items.map((item, index) => {
        const product = findOrderProduct(item);
        return (
          <div className="flex items-center gap-2" key={index}>
            {product?.image && <span className={styles.productImage}>
              <Image src={product.image} alt="" fill sizes="40px" className="object-contain p-0.5" />
            </span>}
            <span>{item.name} ({item.weight}) <span className="whitespace-nowrap">- {number.format(item.quantity)} کیسه</span></span>
          </div>
        );
      })}
    </div>
  );
}

