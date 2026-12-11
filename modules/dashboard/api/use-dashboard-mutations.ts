"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { dashboardApi } from "@/modules/dashboard/api/dashboard-api";
import { dashboardQuery } from "@/modules/dashboard/api/dashboard-query";
import { sessionQuery } from "@/modules/account/api/session-query";

export function useSaveName() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: dashboardApi.saveName,
    onSuccess: async (profile) => {
      client.setQueryData(dashboardQuery.queryKey, (data) => data ? { ...data, profile } : data);
      client.setQueryData(sessionQuery.queryKey, (session) =>
        session?.authenticated ? { ...session, user: profile } : session,
      );
      await client.invalidateQueries(dashboardQuery);
    },
  });
}

export function useSavePreferences() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: dashboardApi.savePreferences,
    onSuccess: async (preferences) => {
      client.setQueryData(dashboardQuery.queryKey, (data) => data ? { ...data, preferences } : data);
      await client.invalidateQueries(dashboardQuery);
    },
  });
}
