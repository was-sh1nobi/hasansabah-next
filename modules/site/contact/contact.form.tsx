"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL } from "./contact.data";
import { styles } from "./contact.styles";

const subjects = [
  "سفارش و خرید برنج",
  "خرید عمده",
  "سؤال درباره محصول",
  "پیشنهاد و انتقاد",
  "سایر موارد",
];

export function ContactForm() {
  const [error, setError] = useState("");
  const [draftLink, setDraftLink] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim() || "پیام از سایت حسن صباح";
    const message = String(data.get("message") ?? "").trim();

    if (!name || !phone || !message) {
      setError("لطفاً نام، شماره تماس و متن پیام را کامل وارد کنید.");
      setDraftLink("");
      return;
    }

    const body = [message, "", `نام: ${name}`, `شماره تماس: ${phone}`, email && `ایمیل: ${email}`].join("\r\n").trimEnd();
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setError("");
    setDraftLink(href);
    window.location.href = href;
  }

  return (
    <section className={styles.formPanel} aria-labelledby="contact-form-title">
      <header className={styles.formHeading}>
        <h2 id="contact-form-title">ارسال پیام</h2>
        <p>نظر، پیشنهاد یا درخواست خود را برای ما بفرستید.</p>
      </header>
      <form className={styles.form} onSubmit={handleSubmit} onChange={() => {
        setError("");
        setDraftLink("");
      }}>
        <label className={styles.field}>
          <span>نام و نام خانوادگی</span>
          <input type="text" name="name" autoComplete="name" required placeholder="نام و نام خانوادگی" />
        </label>
        <div className={styles.fieldPair}>
          <label className={styles.field}>
            <span>نشانی ایمیل</span>
            <input type="email" name="email" autoComplete="email" dir="ltr" placeholder="name@example.com" />
          </label>
          <label className={styles.field}>
            <span>شماره تماس</span>
            <input type="tel" name="phone" autoComplete="tel" dir="ltr" required placeholder="۰۹۱۲۳۴۵۶۷۸۹" />
          </label>
        </div>
        <label className={styles.field}>
          <span>موضوع پیام</span>
          <select name="subject" defaultValue="">
            <option value="">انتخاب موضوع پیام</option>
            {subjects.map((subject) => <option key={subject} value={subject}>{subject}</option>)}
          </select>
        </label>
        <label className={styles.field}>
          <span>متن پیام</span>
          <textarea name="message" rows={4} required placeholder="متن پیام را وارد کنید" />
        </label>
        {error && <p className={styles.error} role="alert">{error}</p>}
        <button type="submit" className={styles.submit}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
            <path d="m22 2-7 20-4-9-9-4Z M22 2 11 13" />
          </svg>
          ارسال پیام
        </button>
        {draftLink ? (
          <p className={styles.formNote} role="status">پیش‌نویس آماده است. <a href={draftLink}>باز کردن پیش‌نویس ایمیل</a></p>
        ) : <p className={styles.formNote}>پیام در برنامهٔ ایمیل شما باز می‌شود.</p>}
      </form>
    </section>
  );
}
