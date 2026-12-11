import type { ReactNode } from "react";

import { SiteShell } from "@/modules/site/layout/site-shell";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
