import type { QueryClient } from "@tanstack/react-query";
import { dashboardQuery } from "@/modules/dashboard/api/dashboard-query";
import { sessionQuery } from "@/modules/account/api/session-query";
import type { Session } from "@/modules/account/api/user-service";

export async function replaceSession(client: QueryClient, session: Session) {
  await client.cancelQueries(sessionQuery);
  // Drop data that belongs to the previous account before showing the next one.
  await client.cancelQueries(dashboardQuery);
  client.removeQueries(dashboardQuery);
  client.setQueryData(sessionQuery.queryKey, session);
}
