"use client";

import { useRouter } from "next/navigation";
import { useLogout } from "@/modules/account/api/use-auth-mutations";

export function LogoutButton({ className }: { className?: string }) {
  const router = useRouter();
  const logout = useLogout();
  return (
    <>
      <button type="button" className={className} disabled={logout.isPending} onClick={async () => {
        try {
          await logout.mutateAsync();
          router.replace("/");
        } catch {
          // The mutation error is rendered below.
        }
      }}>خروج از حساب</button>
      {logout.isError && <p role="alert" className="text-xs">خروج انجام نشد. دوباره تلاش کنید.</p>}
    </>
  );
}
