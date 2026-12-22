"use client";

import { Check } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { useSaveName } from "@/modules/dashboard/api/use-dashboard-mutations";
import type { Profile } from "@/modules/dashboard/model";
import { profileFields } from "./profile.model";
import { styles } from "./profile.styles";

function ProfileField({ label, id, children, full = false }: { label: string; id: string; children: ReactNode; full?: boolean }) {
  return (
    <div className={`${styles.field} ${full ? "col-span-full" : ""}`}>
      <label htmlFor={id} className={styles.label}>{label}</label>
      {children}
    </div>
  );
}

function ReadOnlyField({ id, label, value, full = false, direction = "rtl" }: { id: string; label: string; value: string; full?: boolean; direction?: "rtl" | "ltr" }) {
  return (
    <ProfileField id={id} label={label} full={full}>
      <input id={id} dir={direction} className={`${styles.input} text-right`} value={value} placeholder="ثبت نشده" readOnly aria-describedby="profile-field-hint" />
    </ProfileField>
  );
}

export function ProfileForm({ profile, preview, savedName, onSaved }: { profile: Profile; preview: boolean; savedName: string; onSaved: (name: string) => void }) {
  const { mutateAsync: saveName, isPending: pending } = useSaveName();
  const [name, setName] = useState(savedName);
  const [message, setMessage] = useState<"saved" | "preview" | "error" | null>(null);
  const values = profileFields(profile, preview);
  const changed = name.trim() !== savedName.trim();
  const canSave = changed && name.trim().length >= 2 && name.trim().length <= 80 && !pending;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSave) return;
    setMessage(null);
    if (preview) {
      onSaved(name.trim());
      setName(name.trim());
      setMessage("preview");
      return;
    }
    try {
      const updated = await saveName(name.trim());
      onSaved(updated.name);
      setName(updated.name);
      setMessage("saved");
    } catch {
      setMessage("error");
    }
  }

  return (
    <form onSubmit={submit} className={`${styles.panel} @container`} aria-labelledby="profile-form-title">
      <h2 id="profile-form-title" className={styles.heading}>مشخصات فردی و اطلاعات حساب</h2>
      <div className={styles.fields}>
        <ProfileField id="profile-name" label="نام و نام خانوادگی">
          <input id="profile-name" name="name" autoComplete="name" className={styles.input} value={name} onChange={(event) => { setName(event.target.value); setMessage(null); }} required minLength={2} maxLength={80} disabled={pending} />
        </ProfileField>
        <ReadOnlyField id="profile-phone" label="شماره تلفن همراه" value={values.phone} direction="ltr" />
        <ReadOnlyField id="profile-email" label="نشانی ایمیل" value={values.email} direction="ltr" />
        <ReadOnlyField id="profile-national-id" label="کد ملی" value={values.nationalId} direction="ltr" />
        <ReadOnlyField id="profile-bank" label="شماره کارت بانکی" value={values.bankCard} direction="ltr" />
        <ReadOnlyField id="profile-birth" label="تاریخ تولد" value={values.birthDate} direction="ltr" />
        <ReadOnlyField id="profile-postal" label="کد پستی" value={values.postalCode} direction="ltr" />
        <ReadOnlyField id="profile-city" label="استان / شهر" value={values.city} />
        <ReadOnlyField id="profile-address" label="نشانی دقیق پستی" value={values.address} full />
        <p id="profile-field-hint" className="col-span-full text-[11px] leading-5 text-[#756751]">در حال حاضر فقط نام و نام خانوادگی قابل ویرایش است.</p>
      </div>
      <div className={styles.footer}>
        {message && <p role={message === "error" ? "alert" : "status"} className={`me-auto text-xs ${message === "error" ? "text-red-800" : "text-olive-dark"}`}>
          {message === "saved" ? "تغییرات ذخیره شد." : message === "preview" ? "نام در پیش‌نمایش تغییر کرد." : "ذخیره ممکن نشد. دوباره امتحان کنید."}
        </p>}
        <button type="button" className={styles.secondary} disabled={!changed || pending} onClick={() => { setName(savedName); setMessage(null); }}>انصراف</button>
        <button type="submit" className={styles.primary} disabled={!canSave}>{pending ? "در حال ذخیره…" : "ذخیره تغییرات"}<Check size={16} aria-hidden="true" /></button>
      </div>
    </form>
  );
}
