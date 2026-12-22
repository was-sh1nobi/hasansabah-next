"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

import { useRouter } from "next/navigation";
import { accountReturnPath } from "@/modules/account/navigation";
import type { AuthFormResult } from "@/modules/account/api/user-service";
import { useAuthenticate } from "@/modules/account/api/use-auth-mutations";

import { styles } from "./account.styles";

const FIELD_SHELL =
  "border-olive-dark/40 focus-within:border-olive-dark flex items-center gap-3 rounded-xl border bg-transparent px-3.5 transition-colors";

const INPUT_BASE =
  "text-ink placeholder:text-ink-muted w-full min-w-0 bg-transparent py-2.5 text-sm outline-none sm:text-[15px]";

function Sprig({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 36 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={flip ? "h-4 w-8 shrink-0 -scale-x-100" : "h-4 w-8 shrink-0"}
    >
      <path d="M2 10c9-2 20-2 31-4" />
      <path d="M10 8.5c-1-3-3-4.5-5-5 1.5 2 2.5 3.5 5 5Z" />
      <path d="M18 7.5c-1-3-3-4.5-5-5 1.5 2 2.5 3.5 5 5Z" />
      <path d="M26 6.5c-1-2.5-2.5-4-4.5-4.5 1.5 1.8 2.5 3 4.5 4.5Z" />
      <path d="M13 8.5c-1 2.5-2.5 4-4.5 4.5 1.5-1.8 2.5-3 4.5-4.5Z" />
      <path d="M21 7.5c-1 2.5-2.5 4-4.5 4.5 1.5-1.8 2.5-3 4.5-4.5Z" />
    </svg>
  );
}

export function AccountForm({ mode }: { mode: "login" | "register" }) {
  const isRegister = mode === "register";
  const router = useRouter();
  const { mutateAsync, isPending: pending, reset } = useAuthenticate(mode);
  const [result, setResult] = useState<AuthFormResult>(null);
  const formError = result && "error" in result ? result : null;
  const completed = result && "completed" in result ? result.completed : null;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || completed === "register") return;

    const form = new FormData(event.currentTarget);
    setResult(null);
    try {
      const response = await mutateAsync(form);
      if (response.error) {
        setResult(response.error);
      } else if (response.session) {
        router.replace(accountReturnPath(window.location.search));
      } else {
        setResult({ completed: mode });
      }
    } catch {
      setResult({ error: "ارتباط با سرویس حساب برقرار نشد. دوباره تلاش کنید." });
    } finally {
      reset();
    }
  }

  const [showPassword, setShowPassword] = useState(false);
  const [showRecoveryNotice, setShowRecoveryNotice] = useState(false);

  return (
    <section
      aria-labelledby="account-form-title"
      className={`${styles.frame} px-4 pt-7 pb-4 sm:px-10`}
    >
      <header className="text-center">
        <div className="text-olive-dark flex items-center justify-center gap-3">
          <Sprig />
          <h1
            id="account-form-title"
            className="font-display text-ink text-[clamp(1.45rem,4.7vw,2.25rem)] leading-tight"
          >
            {isRegister ? "ساخت حساب کاربری" : "ورود به حساب کاربری"}
          </h1>
          <Sprig flip />
        </div>
        <p className="text-ink/80 mt-1 text-sm leading-6">
          {isRegister
            ? "برای خرید و پیگیری سفارش‌ها، حساب کاربری خود را بسازید."
            : "برای ادامه خرید و دسترسی به سفارش‌های خود وارد شوید."}
        </p>
      </header>

      <form
        onSubmit={submit}
        className="mx-auto mt-5 max-w-[27rem] space-y-3"
      >
        {isRegister && (
          <label className={FIELD_SHELL}>
            <span className="sr-only">نام کاربری</span>
            <input
              name="username"
              autoComplete="username"
              required
              maxLength={80}
              placeholder="نام کاربری"
              className={INPUT_BASE}
            />
          </label>
        )}
        <label className={FIELD_SHELL}>
          <span className="sr-only">ایمیل</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="text-olive-dark/85 size-[18px] shrink-0"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M5 20a7 7 0 0 1 14 0" />
          </svg>
          <input
            type="email"
            name="email"
            required
            autoComplete={isRegister ? "email" : "username"}
            maxLength={254}
            placeholder="ایمیل"
            className={INPUT_BASE}
          />
        </label>

        <div className={FIELD_SHELL}>
          <label htmlFor="account-password" className="sr-only">رمز عبور</label>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="text-olive-dark/85 size-[18px] shrink-0"
          >
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          <input
            type={showPassword ? "text" : "password"}
            id="account-password"
            name="password"
            required
            autoComplete={isRegister ? "new-password" : "current-password"}
            minLength={isRegister ? 8 : undefined}
            maxLength={128}
            aria-describedby={isRegister ? "account-password-hint" : undefined}
            placeholder="رمز عبور"
            className={INPUT_BASE}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "پنهان کردن رمز عبور" : "نمایش رمز عبور"}
            aria-pressed={showPassword}
            className="text-ink/70 hover:text-ink cursor-pointer p-1 transition-colors"
          >
            {showPassword ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="size-[18px]"
              >
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="size-[18px]"
              >
                <path d="M9.9 4.2A10.5 10.5 0 0 1 12 4c6.5 0 10 8 10 8a17.3 17.3 0 0 1-3.3 4.5" />
                <path d="M14.1 14.1a3 3 0 1 1-4.2-4.2" />
                <path d="M6.6 6.6A16.5 16.5 0 0 0 2 12s3.5 8 10 8a10 10 0 0 0 5.4-1.6" />
                <path d="m3 3 18 18" />
              </svg>
            )}
          </button>
        </div>

        {isRegister ? (
          <p id="account-password-hint" className="text-sm text-ink/80">
            رمز عبور باید دست‌کم ۸ نویسه داشته باشد.
          </p>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5 text-sm">
            <button
              type="button"
              onClick={() => setShowRecoveryNotice((visible) => !visible)}
              aria-expanded={showRecoveryNotice}
              className="text-olive-dark cursor-pointer underline underline-offset-4"
            >
              رمز عبور را فراموش کرده‌اید؟
            </button>
          </div>
        )}

        {showRecoveryNotice && (
          <p role="status" className="text-sm text-ink/80">
            بازیابی رمز عبور هنوز فعال نشده است.
          </p>
        )}

        {formError && (
          <p role="alert" className="text-sm font-medium text-red-800">
            {formError.error}
          </p>
        )}

        {completed && (
          <p role="status" className="text-center text-sm text-olive-dark">
            {completed === "register" ? "حساب ساخته شد. برای ادامه وارد شوید." : "ورود موفق بود."}
          </p>
        )}

        <div className="mx-auto w-[90%] pt-1">
          <button
            type="submit"
            disabled={pending || completed === "register"}
            className="bg-olive-dark text-cream hover:bg-olive focus-visible:ring-olive-dark/50 flex w-full cursor-pointer items-center justify-between gap-3 rounded-full px-5 py-2 font-display text-2xl leading-7 sm:px-9 transition-colors focus-visible:ring-2 focus-visible:outline-none disabled:cursor-wait disabled:opacity-70"
          >
            <span className="text-gold/80">
              <Sprig />
            </span>
            <span>{pending ? "در حال بررسی…" : completed === "register" ? "حساب ساخته شد" : isRegister ? "ساخت حساب" : "ورود"}</span>
            <span className="text-gold/80">
              <Sprig flip />
            </span>
          </button>
        </div>
      </form>

      <div
        aria-hidden="true"
        className="text-olive-dark/35 mx-auto mt-5 flex max-w-[17rem] items-center gap-3"
      >
        <span className="h-px flex-1 bg-current" />
        <span className="size-1.5 rotate-45 bg-current" />
        <span className="h-px flex-1 bg-current" />
      </div>

      <p className="text-ink/85 mt-2.5 text-center text-sm">
        {isRegister ? "حساب دارید؟" : "حساب ندارید؟"}{" "}
        <Link
          href={isRegister ? "/login" : "/register"}
          onClick={(event) => {
            if (!new URLSearchParams(window.location.search).has("next")) return;
            event.preventDefault();
            router.push(`${isRegister ? "/login" : "/register"}?next=${encodeURIComponent(accountReturnPath(window.location.search))}`);
          }}
          className="text-olive-dark font-bold underline underline-offset-4"
        >
          {isRegister ? "وارد شوید" : "ثبت‌نام کنید"}
        </Link>
      </p>
    </section>
  );
}
