import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { ShopIcon } from "@/modules/shop/shop.icons";
import { cartItemId, cartMoney, cartNumber, type CartLine } from "./cart-model";
import { styles } from "./cart.styles";

type Props = {
  item: CartLine;
  onQuantity: (quantity: number) => void;
  onRemove: () => void;
};

export function CartItem({ item, onQuantity, onRemove }: Props) {
  const title = `${item.name} (${item.weightLabel})`;
  return (
    <li id={cartItemId(item.id)} className={styles.row}>
      <div className={styles.product}>
        <span className={styles.image}>
          {item.image ? <Image src={item.image} alt="" fill sizes="68px" className="object-contain p-1" /> : <ShopIcon name="basket" />}
        </span>
        <div className="min-w-0">
          <p className="text-sm leading-6 font-bold wrap-anywhere">{title}</p>
          <p className="text-xs text-[#776a53]">{item.price === undefined ? "قیمت روز" : cartMoney(item.price)}</p>
        </div>
      </div>
      <div role="group" aria-label={`تعداد ${title}`} className={styles.quantity}>
        <button type="button" className={styles.quantityButton} aria-label={`افزایش تعداد ${title}`} disabled={item.quantity >= 99} onClick={() => onQuantity(item.quantity + 1)}><Plus size={14} aria-hidden="true" /></button>
        <output aria-live="polite" className="min-w-5 text-center text-sm font-medium">{cartNumber.format(item.quantity)}</output>
        <button type="button" className={styles.quantityButton} aria-label={`کاهش تعداد ${title}`} disabled={item.quantity <= 1} onClick={() => onQuantity(item.quantity - 1)}><Minus size={14} aria-hidden="true" /></button>
      </div>
      <span className="text-xs font-bold whitespace-nowrap">{item.price === undefined ? "قیمت روز" : cartMoney(item.price * item.quantity)}</span>
      <button type="button" className={styles.remove} aria-label={`حذف ${title}`} onClick={onRemove}><Trash2 size={17} strokeWidth={1.6} aria-hidden="true" /></button>
    </li>
  );
}
