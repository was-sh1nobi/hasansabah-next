"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { replaceSession } from "@/modules/shared/query/session-cache";
import { userService } from "@/modules/account/api/user-service";

const scope = { id: "session" };

export function useAuthenticate(mode: "login" | "register") {
  const client = useQueryClient();
  return useMutation({
    scope,
    mutationFn: userService[mode],
    onSuccess: async (result) => {
      if ("session" in result && result.session) await replaceSession(client, result.session);
    },
    gcTime: 0,
  });
}

export function useLogout() {
  const client = useQueryClient();
  return useMutation({
    scope,
    mutationFn: userService.logout,
    onSuccess: () => replaceSession(client, { authenticated: false }),
  });
}
