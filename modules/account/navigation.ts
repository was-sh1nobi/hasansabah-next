export function loginHref(path: string) {
  return `/login?next=${encodeURIComponent(path)}`;
}

export function accountReturnPath(search: string) {
  const target = new URLSearchParams(search).get("next");
  return target && /^\/dashboard(?:\/[a-z-]+)?$/.test(target) ? target : "/dashboard";
}
