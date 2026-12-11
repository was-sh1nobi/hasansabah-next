import { apiBase, backendUrl, cookieRequestOptions } from "@/modules/shared/api/api-config";
import type { Profile } from "@/modules/dashboard/model";

type AuthenticatedSession = { authenticated: true; uuid: string; user?: Profile };
export type Session = AuthenticatedSession | { authenticated: false; uuid?: undefined; user?: undefined };
export type AuthFormResult = {
  error: string;
  identifier?: string;
  username?: string;
} | { completed: "register" | "login" } | null;

type AuthResult =
  | { session: AuthenticatedSession; error: null }
  | { error: null; session?: undefined }
  | { error: Extract<AuthFormResult, { error: string }> };

async function info(signal?: AbortSignal): Promise<Session> {
  if (!apiBase) return { authenticated: false };

  const response = await fetch(backendUrl("/auth/info"), { ...cookieRequestOptions, signal });
  if (response.status === 401 || response.status === 403) return { authenticated: false };
  if (!response.ok) throw new Error("Session request failed");

  const session = await response.json();
  if (session?.authenticated === false || session?.success === false) return { authenticated: false };
  if (typeof session?.uuid !== "string" || !session.uuid.trim()) throw new Error("Invalid session response");

  return { authenticated: true, uuid: session.uuid, user: session.user };
}

async function login(form: FormData): Promise<AuthResult> {
  const response = await fetch(backendUrl("/auth/login"), {
    ...cookieRequestOptions,
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: String(form.get("email") ?? "").trim(),
      password: form.get("password"),
    }),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || (result?.authenticated !== true && result?.success !== true)) {
    const error = response.status === 401
      ? "ایمیل یا رمز عبور اشتباه است."
      : "ورود انجام نشد. دوباره تلاش کنید.";
    return { error: { error } };
  }
  const session = await info();
  if (session.authenticated) return { session, error: null };
  return { error: { error: "ورود پذیرفته شد، اما نشست کاربری تأیید نشد." } };
}

async function register(form: FormData): Promise<AuthResult> {
  const email = String(form.get("email") ?? "").trim();
  const username = String(form.get("username") ?? "").trim();
  const password = String(form.get("password") ?? "");

  const response = await fetch(backendUrl("/auth/register"), {
    ...cookieRequestOptions,
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, username, password }),
  });
  const result = await response.json().catch(() => null);
  const error = typeof result?.error === "string" && result.error ? result.error : undefined;

  if (!response.ok || result?.success === false || error) {
    const message = error ?? (typeof result?.message === "string" ? result.message : "ساخت حساب انجام نشد.");
    return { error: { error: message, identifier: email, username } };
  }
  if (result?.authenticated === true) {
    const session = await info();
    if (session.authenticated) return { session, error: null };
  }
  return { error: null };
}

export const userService = {
  info,
  isAuthenticated: (session?: Session) => session?.authenticated === true,
  login,
  register,
  async logout() {
    const response = await fetch(backendUrl("/api/auth/logout"), { ...cookieRequestOptions, method: "POST" });
    if (!response.ok && response.status !== 401) throw new Error("Logout failed");
  },
};
