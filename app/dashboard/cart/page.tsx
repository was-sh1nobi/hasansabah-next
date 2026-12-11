import type { Metadata } from "next";
import { CartView } from "@/modules/cart/ui/cart-view";

export const metadata: Metadata = { title: "سبد خرید | حسن صباح" };
export default function CartPage() {
  return <CartView />;
}
