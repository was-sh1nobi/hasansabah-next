export type RiceTypeId = "hasansabah" | "hashemi" | "alamut";
export type ServingStyleId = "daily" | "family" | "formal";

export type Option<T extends string> = {
  id: T;
  label: string;
};

export type RecipeStep = {
  title: string;
  description: string;
};

export type RecipeData = {
  title: string;
  subtitle: string;
  prepTime: string;
  steamTime: string;
  waterRatio: string;
  servings: string;
  steps: RecipeStep[];
  tip: string;
  /** Add public image path here later when dish photos are ready. */
  image?: string;
};

export const RICE_TYPES: Option<RiceTypeId>[] = [
  { id: "hasansabah", label: "برنج حسن صباح" },
  { id: "hashemi", label: "هاشمی" },
  { id: "alamut", label: "محلی الموت" },
];

export const SERVING_STYLES: Option<ServingStyleId>[] = [
  { id: "daily", label: "سفره روزانه" },
  { id: "family", label: "مهمانی خانوادگی" },
  { id: "formal", label: "ضیافت رسمی" },
];

export const DEFAULT_RICE_TYPE: RiceTypeId = "hashemi";
export const DEFAULT_SERVING_STYLE: ServingStyleId = "family";

const RICE_META: Record<
  RiceTypeId,
  {
    parenName: string;
    descName: string;
    soak: string;
    boil: string;
    trait: string;
    tipExtra: string;
  }
> = {
  hasansabah: {
    parenName: "منتخب حسن صباح",
    descName: "برنج حسن صباح",
    soak: "۴۵ دقیقه تا ۲ ساعت",
    boil: "۷ تا ۱۰ دقیقه",
    trait: "قدکشیده، خوش‌عطر",
    tipExtra:
      "برای حفظ عطر طبیعی برنج، از شست‌وشوی بیش از حد و چنگ زدن شدید دانه‌ها خودداری کنید.",
  },
  hashemi: {
    parenName: "هاشمی",
    descName: "برنج هاشمی حسن صباح",
    soak: "۳۰ دقیقه تا ۲ ساعت",
    boil: "۶ تا ۱۰ دقیقه",
    trait: "بافتی دانه‌دانه، عطری اصیل",
    tipExtra:
      "برای عطری گرم‌تر و طعمی اصیل‌تر، در پایان دم‌کشی چند دقیقه پیش از سرو، مقدار کمی زعفران دم‌کرده ناب ایرانی به برنج اضافه کنید.",
  },
  alamut: {
    parenName: "محلی الموت",
    descName: "برنج محلی الموت حسن صباح",
    soak: "۱ تا ۳ ساعت",
    boil: "۸ تا ۱۲ دقیقه",
    trait: "طعمی اصیل، بافتی لطیف و کوهستانی",
    tipExtra:
      "برنج محلی الموت با کره محلی و دم‌کشی آرام‌تر، عطر و طعم کوهستانی خود را به بهترین شکل آزاد می‌کند.",
  },
};

const STYLE_META: Record<
  ServingStyleId,
  {
    label: string;
    descSuffix: string;
    prepTime: string;
    steamTime: string;
    waterRatio: string;
    servings: string;
    serveNote: string;
  }
> = {
  daily: {
    label: "سفره روزانه",
    descSuffix: "مناسب سفره‌های گرم روزانه",
    prepTime: "حدود ۱۰ دقیقه",
    steamTime: "۳۵ تا ۴۰ دقیقه",
    waterRatio: "به ازای هر پیمانه برنج، ۴ تا ۵ پیمانه آب",
    servings: "برای ۲ تا ۳ نفر (حدود ۲ پیمانه برنج)",
    serveNote:
      "پس از دم‌کشی، برنج را به‌آرامی در ظرف سرو بکشید و در کنار خورشت یا کباب روزانه میل کنید.",
  },
  family: {
    label: "مهمانی خانوادگی",
    descSuffix: "مناسب مهمانی‌های خانوادگی",
    prepTime: "حدود ۱۵ دقیقه",
    steamTime: "۴۵ تا ۵۰ دقیقه",
    waterRatio: "به ازای هر پیمانه برنج، ۶ تا ۷ پیمانه آب",
    servings: "برای ۴ تا ۶ نفر (حدود ۳ پیمانه برنج)",
    serveNote:
      "پس از دم‌کشی، برنج را به‌آرامی در ظرف سرو بکشید تا دانه‌ها سالم و جدا از هم بمانند. می‌توانید روی برنج را با کمی زعفران دم‌کرده تزئین کنید.",
  },
  formal: {
    label: "ضیافت رسمی",
    descSuffix: "مناسب ضیافت‌ها و مجالس رسمی",
    prepTime: "حدود ۲۰ دقیقه",
    steamTime: "۵۰ تا ۶۰ دقیقه",
    waterRatio: "به ازای هر پیمانه برنج، ۷ تا ۸ پیمانه آب",
    servings: "برای ۸ تا ۱۰ نفر (حدود ۵ پیمانه برنج)",
    serveNote:
      "برنج را لایه‌لایه در دیس بکشید تا دانه‌ها کاملاً قدکشیده و مجلسی بمانند و سطح آن را با برنج زعفرانی و ته‌دیگ طلایی بیارایید.",
  },
};

// ponytail: composed from 3x3 rice/style traits; replace with per-recipe CMS entries when copy diverges.
export function getRecipe(
  riceType: RiceTypeId,
  servingStyle: ServingStyleId,
): RecipeData {
  const rice = RICE_META[riceType];
  const style = STYLE_META[servingStyle];

  return {
    title: `دستور پخت برنج حسن صباح (${rice.parenName}) در سبک ${style.label}`,
    subtitle: `دستور پخت پیشنهادی برای ${rice.descName}، با ${rice.trait} و ${style.descSuffix}.`,
    prepTime: style.prepTime,
    steamTime: style.steamTime,
    waterRatio: style.waterRatio,
    servings: style.servings,
    steps: [
      {
        title: "شست‌وشو",
        description:
          "برنج را ۲ تا ۳ بار با آب ولرم بشویید تا آب آن تقریباً زلال شود. این کار به شفافیت و دانه‌دانه شدن برنج کمک می‌کند.",
      },
      {
        title: "خیساندن",
        description: `برنج شسته‌شده را در آب ولرم و کمی نمک به مدت ${rice.soak} بخیسانید تا دانه‌ها به‌خوبی آب جذب کنند و هنگام پخت، بلند و یکدست شوند.`,
      },
      {
        title: "جوشاندن",
        description: `در قابلمه‌ای بزرگ آب را به جوش آورید و نمک را اضافه کنید. برنج خیسانده‌شده را به آب جوش بیفزایید و ${rice.boil} بجوشانید تا دانه‌های برنج کمی نرم شوند. سپس برنج را در آبکش ریخته و اجازه دهید آب اضافی آن خارج شود.`,
      },
      {
        title: "دم‌کشی",
        description: `کف قابلمه کمی روغن و در صورت تمایل نان یا سیب‌زمینی قرار دهید. برنج آبکش‌شده را به‌آرامی در قابلمه بریزید، روی آن چند قاشق روغن یا کره بدهید، درِ قابلمه را بگذارید و برنج را به مدت ${style.steamTime} روی حرارت ملایم دم کنید.`,
      },
      {
        title: "سرو",
        description: style.serveNote,
      },
    ],
    tip: rice.tipExtra,
  };
}
