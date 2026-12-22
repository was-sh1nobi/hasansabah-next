export function loginHref(path: string) {
  return `/login?next=${encodeURIComponent(path)}`;
}

export function accountReturnPath(search: string) {
  const target = new URLSearchParams(search).get("next");
  return target && /^\/dashboard(?:\/[a-z-]+|\/orders\/[a-zA-Z0-9_-]+(?:\/invoice)?|\/reports\/seller)?$/.test(target) ? target : "/dashboard";
}
