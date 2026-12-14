import Image from "next/image";
import { ShopIcon } from "@/modules/shop/shop.icons";
import { cartMoney, cartNumber, type CartLine } from "./cart-model";

type Props = {
  item: CartLine;
  selected: boolean;
  onSelect: () => void;
  onQuantity: (quantity: number) => void;
  onRemove: () => void;
};

export function CartItem({ item, selected, onSelect, onQuantity, onRemove }: Props) {
  const title = `${item.name}، ${item.weightLabel}`;
  return (
    <li className="flex flex-wrap items-center gap-2 rounded-xl border border-olive/20 bg-cream/55 p-3 sm:gap-3">
      <input type="checkbox" className="size-4 accent-olive-dark" aria-label={`انتخاب ${title}`} checked={selected} onChange={onSelect} />
      {item.image ? <Image src={item.image} alt="" width={60} height={72} className="h-16 w-12 border-none object-contain outline-none" />
        : <span aria-hidden="true" className="grid h-16 w-12 place-items-center rounded-lg border border-dashed border-olive/40 text-olive-dark"><ShopIcon name="basket" /></span>}
      <div className="min-w-[7rem] flex-1">
        <p className="text-sm font-bold">{item.name}</p>
        <p className="mt-1 text-xs text-ink-muted">{item.weightLabel}</p>
      </div>
      <div role="group" aria-label={`تعداد ${title}`} className="inline-flex items-center gap-2 rounded-full border border-olive/35 px-1">
        <button type="button" className="size-7 cursor-pointer disabled:opacity-40" aria-label={`افزایش تعداد ${title}`} disabled={item.quantity >= 99} onClick={() => onQuantity(item.quantity + 1)}>+</button>
        <output aria-live="polite" className="min-w-4 text-center text-sm font-bold">{cartNumber.format(item.quantity)}</output>
        <button type="button" className="size-7 cursor-pointer disabled:opacity-40" aria-label={`کاهش تعداد ${title}`} disabled={item.quantity <= 1} onClick={() => onQuantity(item.quantity - 1)}>−</button>
      </div>
      <span className="text-xs font-bold">{item.price === undefined ? "قیمت روز" : cartMoney(item.price * item.quantity)}</span>
      <button type="button" className="cursor-pointer text-xs text-red-800 underline" aria-label={`حذف ${title}`} onClick={onRemove}>حذف</button>
    </li>
  );
}
