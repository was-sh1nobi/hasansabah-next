"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { sessionQuery } from "@/modules/account/api/session-query";
import { userService } from "@/modules/account/api/user-service";

function useSession() {
  const { data, isError, refetch } = useQuery(sessionQuery);
  const status = userService.isAuthenticated(data) ? "authenticated"
    : data ? "guest"
    : isError ? "error"
    : "checking";
  return { status, uuid: data?.uuid, user: data?.user, refetch } as const;
}

const UserContext = createContext<ReturnType<typeof useSession> | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  return <UserContext.Provider value={useSession()}>{children}</UserContext.Provider>;
}

export function useUser() {
  const user = useContext(UserContext);
  if (!user) throw new Error("UserProvider is missing");
  return user;
}
