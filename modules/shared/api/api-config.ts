export const apiBase = process.env.NEXT_PUBLIC_BACKEND_URL?.replace(/\/+$/, "") ?? "";

export const cookieRequestOptions = {
  credentials: "include",
  cache: "no-store",
} satisfies RequestInit;

export function backendUrl(path: string) {
  if (!apiBase) throw new Error("NEXT_PUBLIC_BACKEND_URL is missing");
  return `${apiBase}${path}`;
}
