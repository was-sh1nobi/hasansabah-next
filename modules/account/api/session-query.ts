import { queryOptions } from "@tanstack/react-query";
import { userService } from "./user-service";

export const sessionQuery = queryOptions({
  queryKey: ["session"],
  queryFn: ({ signal }) => userService.info(signal),
  staleTime: Infinity,
  retry: false,
});
