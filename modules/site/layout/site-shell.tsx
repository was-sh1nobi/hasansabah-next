import type { ReactNode } from "react";
import { AccountMenu } from "./account-menu";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-svh flex-col">
      <SiteHeader account={<AccountMenu />} />
      <div className="flex-1">{children}</div>
      <SiteFooter />
    </div>
  );
}
