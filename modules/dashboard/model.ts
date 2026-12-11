export type Profile = {
  name: string;
  identifier: string;
};

export type Order = {
  id: string;
  date: string;
  total: number;
  status: "preparing" | "shipping" | "delivered" | "cancelled";
  shipping?: CheckoutPreferences["shipping"];
  items?: { name: string; quantity: number; weight: string }[];
};

export type DashboardData = {
  profile: Profile;
  orders: Order[];
  preferences: CheckoutPreferences;
};

export const SHIPPING_METHODS = [
  { value: "iran-post", title: "پست ایران", description: "ارسال بسته از طریق شبکهٔ پستی کشور." },
  { value: "chapar", title: "چاپار", description: "ارسال بسته از طریق شرکت چاپار." },
] as const;

export const PAYMENT_METHODS = [
  { value: "online", title: "پرداخت آنلاین", description: "پرداخت از طریق درگاه بانکی هنگام ثبت سفارش." },
  { value: "card-to-card", title: "کارت‌به‌کارت", description: "انتقال مبلغ سفارش به شماره کارت فروشگاه." },
  { value: "sheba", title: "انتقال با شبا", description: "واریز مبلغ سفارش به شماره شبای فروشگاه." },
] as const;

export type CheckoutPreferences = {
  shipping: (typeof SHIPPING_METHODS)[number]["value"] | null;
  payment: (typeof PAYMENT_METHODS)[number]["value"] | null;
};
