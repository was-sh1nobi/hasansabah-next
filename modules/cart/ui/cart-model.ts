import type { ShopProduct } from "@/modules/shop/shop.types";

export type CartLine = ShopProduct & { quantity: number };
export const cartNumber = new Intl.NumberFormat("fa-IR");
export const cartMoney = (value: number) => `${cartNumber.format(value)} تومان`;

export const cartItemId = (id: string) => `cart-item-${id}`;
