"use client";

import { useUser } from "@/modules/account/ui/user-provider";

/** Shared UI authorization for the sidebar, search and report page. */
export function useSellerReportsAccess() {
  const { can, canPreview } = useUser();
  return can("seller:reports") || canPreview("seller:reports");
}
