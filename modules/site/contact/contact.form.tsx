"use client";

import { useState, type FormEvent } from "react";

const SUBJECT_OPTIONS = [
  "سفارش و خرید برنج",
  "خرید عمده (B2B)",
  "سؤال درباره محصولات",
  "پیشنهاد و انتقاد",
  "سایر موارد",
];

const FIELD_SHELL =
  "border-olive-dark/30 focus-within:border-olive-dark flex items-center gap-3 rounded-xl border bg-transparent px-3.5 transition-colors";

const INPUT_BASE =
  "text-ink placeholder:text-ink-muted w-full min-w-0 bg-transparent py-2.5 text-sm outline-none sm:text-[15px]";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // ponytail: local form confirmation only; replace with POST /api/contact when backend endpoint exists.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError("لطفاً نام، شماره تماس و متن پیام را کامل وارد کنید.");
      return;
    }
    setError(null);
    setSubmitted(true);
    setName("");
    setPhone("");
    setSubject("");
    setMessage("");
  }

  return (
    <section
      aria-labelledby="contact-form-title"
      className="border-olive-dark/45 bg-cream/25 rounded-2xl border p-1.5 shadow-[0_14px_34px_-24px_rgba(44,53,32,0.5)]"
    >
      <div className="border-olive-dark/25 rounded-xl border px-5 py-6 sm:px-7 sm:py-8">
        <div className="flex items-center gap-2.5">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="text-olive-dark size-6 shrink-0"
          >
            <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5l6.74-6.76Z" />
            <path d="M16 8 2 22M17.5 15H9" />
          </svg>
          <h2
            id="contact-form-title"
            className="font-display text-ink text-2xl sm:text-3xl"
          >
            ارسال پیام
          </h2>
        </div>

        <p className="text-ink/80 mt-2 text-sm leading-7 sm:text-[15px]">
          سؤال، پیشنهاد یا درخواست خود را از طریق فرم زیر برای ما ارسال کنید.
        </p>

        {submitted ? (
          <div
            role="status"
            className="border-olive-dark/30 bg-olive/12 mt-6 rounded-xl border p-5 text-center"
          >
            <p className="text-ink text-base font-bold">
              پیام شما با موفقیت ثبت شد.
            </p>
            <p className="text-ink/80 mt-1.5 text-sm leading-7">
              همکاران ما در کوتاه‌ترین زمان با شما تماس خواهند گرفت.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="bg-olive-dark text-cream hover:bg-olive mt-4 cursor-pointer rounded-full px-7 py-2 text-sm font-medium transition-colors"
            >
              ارسال پیام جدید
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className={FIELD_SHELL}>
                <span className="sr-only">نام و نام خانوادگی</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="text-olive-dark/80 size-[18px] shrink-0"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M5 20a7 7 0 0 1 14 0" />
                </svg>
                <input
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="نام و نام خانوادگی *"
                  className={INPUT_BASE}
                />
              </label>

              <label className={FIELD_SHELL}>
                <span className="sr-only">شماره تماس</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="text-olive-dark/80 size-[18px] shrink-0"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
                </svg>
                <input
                  type="tel"
                  name="phone"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="شماره تماس *"
                  className={INPUT_BASE}
                />
              </label>
            </div>

            <label className={FIELD_SHELL}>
              <span className="sr-only">موضوع پیام</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="text-olive-dark/80 size-[18px] shrink-0"
              >
                <path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" />
              </svg>
              <select
                name="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={`${INPUT_BASE} cursor-pointer appearance-none ${subject ? "text-ink" : "text-ink-muted"}`}
              >
                <option value="">موضوع پیام</option>
                {SUBJECT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-cream text-ink">
                    {opt}
                  </option>
                ))}
              </select>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="text-ink/70 pointer-events-none size-4 shrink-0"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </label>

            <label className="border-olive-dark/30 focus-within:border-olive-dark flex items-start gap-3 rounded-xl border bg-transparent px-3.5 py-2.5 transition-colors">
              <span className="sr-only">متن پیام</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="text-olive-dark/80 mt-1 size-[18px] shrink-0"
              >
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
              <textarea
                name="message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="متن پیام *"
                className="text-ink placeholder:text-ink-muted w-full min-w-0 resize-y bg-transparent text-sm leading-7 outline-none sm:text-[15px]"
              />
            </label>

            {error && (
              <p role="alert" className="text-sm font-medium text-red-800">
                {error}
              </p>
            )}

            <div className="flex justify-center pt-2">
              <button
                type="submit"
                className="bg-olive-dark text-cream hover:bg-olive focus-visible:ring-olive-dark/50 inline-flex cursor-pointer items-center gap-2.5 rounded-full px-12 py-3 text-sm font-medium shadow-[0_10px_24px_-12px_rgba(28,32,21,0.85)] transition-colors focus-visible:ring-2 focus-visible:outline-none sm:text-base"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="size-4 shrink-0"
                >
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
                <span>ارسال پیام</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
