export type FaqCategoryId =
  | "all"
  | "products"
  | "shipping"
  | "wholesale"
  | "storage"
  | "other";

export type FaqIconName =
  | "grid"
  | "wheat"
  | "box"
  | "handshake"
  | "pot"
  | "info"
  | "bowl"
  | "cart"
  | "truck"
  | "boxes"
  | "jar";

export type FaqCategory = {
  id: FaqCategoryId;
  label: string;
  icon: FaqIconName;
};

export type FaqItem = {
  id: string;
  category: Exclude<FaqCategoryId, "all">;
  icon: FaqIconName;
  question: string;
  answer: string;
};

export const FAQ_CATEGORIES: FaqCategory[] = [
  { id: "all", label: "همه سوالات", icon: "grid" },
  { id: "products", label: "محصولات و کیفیت", icon: "wheat" },
  { id: "shipping", label: "سفارش و ارسال", icon: "box" },
  { id: "wholesale", label: "خرید عمده (B2B)", icon: "handshake" },
  { id: "storage", label: "نگهداری و مصرف", icon: "pot" },
  { id: "other", label: "سایر موارد", icon: "info" },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "difference",
    category: "products",
    icon: "wheat",
    question: "برنج حسن صباح چه تفاوتی با برنج‌های معمولی دارد؟",
    answer:
      "برنج حسن صباح در مزارع کوهستانی منطقه الموت قزوین کشت می‌شود و به دلیل آب‌وهوای خاص، خاک غنی و روش کشت سنتی، عطر، طعم و کیفیت بالاتری نسبت به برنج‌های رایج دارد.",
  },
  {
    id: "varieties",
    category: "products",
    icon: "bowl",
    question: "انواع برنج حسن صباح کدام‌اند؟",
    answer:
      "برنج حسن صباح در انواع هاشمی ممتاز، محلی الموت و برنج منتخب حسن صباح و در بسته‌های ۵، ۱۰ و ۲۰ کیلوگرمی عرضه می‌شود تا متناسب با سفره روزانه و مجالس شما باشد.",
  },
  {
    id: "how-to-order",
    category: "shipping",
    icon: "cart",
    question: "چگونه می‌توانم سفارش بدهم؟",
    answer:
      "از بخش «خرید برنج» نوع و وزن دلخواه خود را انتخاب کنید، به سبد خرید بیفزایید و با ثبت نشانی و پرداخت آنلاین، سفارش خود را نهایی نمایید.",
  },
  {
    id: "shipping-cities",
    category: "shipping",
    icon: "truck",
    question: "ارسال سفارش‌ها به چه شهرهایی انجام می‌شود؟",
    answer:
      "ارسال سفارش‌ها به سراسر ایران از طریق پست پیشتاز و باربری مطمئن انجام می‌شود و بسته به مقصد، معمولاً بین ۲ تا ۵ روز کاری تحویل داده می‌شود.",
  },
  {
    id: "wholesale",
    category: "wholesale",
    icon: "boxes",
    question: "آیا امکان خرید عمده برای فروشگاه‌ها و رستوران‌ها وجود دارد؟",
    answer:
      "بله، برای رستوران‌ها، فروشگاه‌ها، کترینگ‌ها و سازمان‌ها امکان خرید عمده با شرایط همکاری و ارسال مستقیم فراهم است. برای هماهنگی از طریق صفحه «تماس با ما» در ارتباط باشید.",
  },
  {
    id: "storage",
    category: "storage",
    icon: "jar",
    question: "بهترین روش نگهداری برنج چیست؟",
    answer:
      "برنج را در محیطی خشک، خنک و دور از رطوبت و نور مستقیم آفتاب نگهداری کنید. استفاده از کیسه نخی یا ظرف دربسته و قرار دادن چند حبه سیر خشک یا کمی نمک به ماندگاری بیشتر کمک می‌کند.",
  },
  {
    id: "authenticity",
    category: "other",
    icon: "info",
    question: "چگونه از اصالت و تازه بودن برنج مطمئن شویم؟",
    answer:
      "تمامی بسته‌های برنج حسن صباح بدون مواد افزودنی و با تاریخ برداشت و بسته‌بندی مشخص عرضه می‌شوند و به‌صورت مستقیم از شالیزارهای الموت تأمین می‌گردند.",
  },
];
