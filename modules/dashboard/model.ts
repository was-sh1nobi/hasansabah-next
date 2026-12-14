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
  items?: { productId?: string; name: string; quantity: number; weight: string }[];
};

export type DashboardData = {
  profile: Profile;
  orders: Order[];
  preferences: CheckoutPreferences;
  loyaltyPoints?: number | null;
  walletCredit?: number | null;
};

export const SHIPPING_METHODS = [
  { value: "iran-post", title: "پست ایران", description: "ارسال بسته از طریق شبکهٔ پستی کشور.", artwork: "/images/heritage/iran-post.webp" },
  { value: "chapar", title: "چاپار", description: "ارسال بسته از طریق شرکت چاپار.", artwork: "/images/heritage/chapar.webp" },
] as const;

export const PAYMENT_METHODS = [
  { value: "online", title: "پرداخت آنلاین", description: "پرداخت از طریق درگاه بانکی هنگام ثبت سفارش.", artwork: "/images/heritage/online.webp" },
  { value: "card-to-card", title: "کارت‌به‌کارت", description: "انتقال مبلغ سفارش به شماره کارت فروشگاه.", artwork: "/images/heritage/card-to-card.webp" },
  { value: "sheba", title: "انتقال با شبا", description: "واریز مبلغ سفارش به شماره شبای فروشگاه.", artwork: "/images/heritage/sheba.webp" },
] as const;

export type CheckoutPreferences = {
  shipping: (typeof SHIPPING_METHODS)[number]["value"] | null;
  payment: (typeof PAYMENT_METHODS)[number]["value"] | null;
};
