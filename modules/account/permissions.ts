export type UserRole = "user" | "seller" | "admin";
export type UserPermission = "seller:reports";

// Deny access unless the backend returns an explicitly recognized role.
export function parseUserRole(value: unknown): UserRole | null {
  return value === "user" || value === "seller" || value === "admin" ? value : null;
}

const permissions: Record<UserRole, readonly UserPermission[]> = {
  user: [],
  seller: [],
  admin: ["seller:reports"],
};

export function hasPermission(role: UserRole | null, permission: UserPermission): boolean {
  const verifiedRole = parseUserRole(role);
  return verifiedRole !== null && permissions[verifiedRole].includes(permission);
}
