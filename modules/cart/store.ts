"use client";

import { useSyncExternalStore } from "react";
import { SHOP_PRODUCTS } from "@/modules/shop/shop.data";

type Cart = Readonly<Record<string, number>>;
const key = "hasansabah.cart.v1";
const catalogIds = new Set(SHOP_PRODUCTS.map(({ id }) => id));
const empty: Cart = {};
let cart = empty;
const listeners = new Set<() => void>();

function readCart(): Cart {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(key) ?? "{}");
    if (raw && typeof raw === "object" && !Array.isArray(raw)) {
      return Object.fromEntries(Object.entries(raw).filter(([id, quantity]) =>
        catalogIds.has(id) && Number.isSafeInteger(quantity) && quantity > 0 && quantity <= 99,
      ));
    }
  } catch {
    return cart;
  }
  return empty;
}

function notify(next: Cart) {
  cart = next;
  listeners.forEach((listener) => listener());
}
function sync(event: StorageEvent) {
  if (event.key === key || event.key === null) notify(readCart());
}
function subscribe(listener: () => void) {
  if (!listeners.size) {
    cart = readCart();
    window.addEventListener("storage", sync);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) window.removeEventListener("storage", sync);
  };
}
function change(update: (draft: Record<string, number>) => void) {
  const next = { ...readCart() };
  update(next);
  try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
  notify(next);
}

export const cartService = {
  add(id: string) {
    change((draft) => { draft[id] = Math.min((draft[id] ?? 0) + 1, 99); });
  },
  setQuantity(id: string, quantity: number) {
    change((draft) => {
      if (quantity <= 0) delete draft[id];
      else draft[id] = Math.min(99, quantity);
    });
  },
  remove(ids: readonly string[]) {
    change((draft) => { ids.forEach((id) => delete draft[id]); });
  },
};
export function useCart() {
  return useSyncExternalStore(subscribe, () => cart, () => empty);
}
