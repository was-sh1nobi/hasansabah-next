export const dashboardPages = [
  { path: "/dashboard/cart", title: "سبد خرید من", breadcrumb: "سبد خرید", description: "بررسی و نهایی‌سازی اقلام موجود در سبد خرید", searchTitle: "سبد خرید" },
  { path: "/dashboard/orders", title: "سفارش‌های من", breadcrumb: "سفارش‌ها", description: "تاریخچه و وضعیت سفارش‌های شما", searchTitle: "سفارش‌های من" },
  { path: "/dashboard/preferences", title: "ارسال و پرداخت", breadcrumb: "ارسال و پرداخت", description: "انتخاب روش ارسال بسته و پرداخت سفارش", searchTitle: "ارسال و پرداخت" },
  { path: "/dashboard/profile", title: "اطلاعات حساب کاربری", breadcrumb: "اطلاعات حساب", description: "مشاهده و ویرایش اطلاعات شخصی و حساب کاربری", searchTitle: "اطلاعات حساب" },
  { path: "/dashboard/reports/seller", title: "آمار و گزارش‌های فروشنده", breadcrumb: "آمار و گزارش‌ها / پنل فروشنده", description: "مشاهده و تحلیل عملکرد فروش، درآمد، سفارش‌ها و آمار محصولات", searchTitle: "آمار و گزارش‌های فروشنده" },
] as const;

export function getDashboardPage(pathname: string) {
  if (pathname.startsWith("/dashboard/orders/")) {
    const invoice = pathname.endsWith("/invoice");
    return { title: invoice ? "فاکتور سفارش" : "جزئیات سفارش", breadcrumb: invoice ? "فاکتور سفارش" : "جزئیات سفارش", description: invoice ? "مشاهده اطلاعات و مبلغ سفارش" : "مشاهده اطلاعات و وضعیت سفارش" };
  }
  return dashboardPages.find(({ path }) => path === pathname);
}
