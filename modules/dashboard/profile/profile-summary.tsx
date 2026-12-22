"use client";

import { useState } from "react";
import { KeyRound, UserRound } from "lucide-react";
import { formatProfileAmount } from "./profile.model";
import { styles } from "./profile.styles";

type Props = {
  name: string;
  preview: boolean;
  walletCredit?: number | null;
  loyaltyPoints?: number | null;
};

export function ProfileSummary({ name, preview, walletCredit, loyaltyPoints }: Props) {
  const [passwordMessage, setPasswordMessage] = useState(false);
  const rows = [
    { label: "شماره مشتری:", value: preview ? "#HS-0000" : "در دسترس نیست" },
    { label: "تاریخ عضویت:", value: preview ? "۱۴۰۵/۰۹/۰۱" : "در دسترس نیست" },
    { label: "اعتبار کیف پول:", value: formatProfileAmount(walletCredit, "تومان") },
    { label: "اعتبار باشگاه:", value: formatProfileAmount(loyaltyPoints, "امتیاز") },
  ];

  return (
    <aside className={styles.panel} aria-labelledby="profile-summary-title">
      <h2 id="profile-summary-title" className={styles.heading}>خلاصه حساب</h2>
      <div className={styles.summaryContent}>
        <div className="grid justify-items-center gap-1 border-b border-[#d7bd94] pb-4 text-center">
          <div className="grid size-18 place-items-center rounded-full border border-[#c6aa79] bg-[#eee1c6] text-[#594c32] shadow-[inset_0_1px_3px_#a88a5626]">
            <UserRound size={36} strokeWidth={1.5} aria-hidden="true" />
          </div>
          <p className="mt-1 max-w-full text-base font-extrabold wrap-anywhere">{name}</p>
          <p className="text-xs text-[#756751]">{preview ? "حساب آزمایشی" : "کاربر"}</p>
        </div>
        <dl className="grid gap-3 border-b border-[#d7bd94] pb-4">
          {rows.map(({ label, value }) => (
            <div key={label} className={styles.summaryItem}>
              <dt className="text-[#756751]">{label}</dt>
              <dd className="font-bold"><bdi>{value}</bdi></dd>
            </div>
          ))}
        </dl>
        <button type="button" className={`${styles.primary} w-full`} onClick={() => setPasswordMessage((shown) => !shown)} aria-expanded={passwordMessage}> <KeyRound size={15} aria-hidden="true" /> تغییر رمز عبور</button>
        {passwordMessage && <p className="text-center text-xs leading-5 text-[#756751]" role="status">امکان تغییر رمز عبور هنوز فعال نشده است.</p>}
      </div>
    </aside>
  );
}
