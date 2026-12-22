import type { Profile } from "@/modules/dashboard/model";

export const profileNumber = new Intl.NumberFormat("fa-IR");

export function formatProfileAmount(value: number | null | undefined, unit: string) {
  return typeof value === "number" && Number.isFinite(value) ? `${profileNumber.format(value)} ${unit}` : "در دسترس نیست";
}

export function profileFields(profile: Profile, preview: boolean) {
  const identifier = profile.identifier.trim();
  const email = identifier.includes("@") ? identifier : "";
  const phone = email ? "" : identifier;

  // Sample display data only; never submit these values or invent account details.
  return {
    phone: phone || (preview ? "۰۹۱۲•••••••" : ""),
    email,
    nationalId: preview ? "••••••۱۲۳۴" : "",
    bankCard: preview ? "•••• •••• •••• ۱۲۳۴" : "",
    birthDate: preview ? "۱۳۸۰/۰۱/۰۱" : "",
    postalCode: preview ? "••••••۱۲۳۴" : "",
    city: preview ? "قزوین - الموت" : "",
    address: preview ? "نشانی نمونه برای پیش‌نمایش" : "",
  };
}
