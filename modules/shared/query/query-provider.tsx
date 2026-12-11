"use client";

import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { SessionExpiredError } from "@/modules/dashboard/api/dashboard-api";
import { replaceSession } from "@/modules/shared/query/session-cache";

function createClient(): QueryClient {
  function onError(error: Error) {
    if (error instanceof SessionExpiredError) void replaceSession(client, { authenticated: false });
  }
  const client = new QueryClient({
    queryCache: new QueryCache({ onError }),
    mutationCache: new MutationCache({ onError }),
  });
  return client;
}

export function QueryProvider({ children }: { children: ReactNode }) {
  const [client] = useState(createClient);
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
