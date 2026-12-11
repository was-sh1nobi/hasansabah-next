import { queryOptions } from "@tanstack/react-query";
import { dashboardApi } from "./dashboard-api";

export const dashboardQuery = queryOptions({
  queryKey: ["dashboard"],
  queryFn: ({ signal }) => dashboardApi.load(signal),
  staleTime: 30_000,
  retry: false,
});
