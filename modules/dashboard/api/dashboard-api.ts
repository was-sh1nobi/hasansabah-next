import { backendUrl, cookieRequestOptions } from "@/modules/shared/api/api-config";
import {
  type CheckoutPreferences, type DashboardData, type Profile,
} from "@/modules/dashboard/model";

export class SessionExpiredError extends Error {}

async function readJson<T>(response: Response): Promise<T> {
  if (response.status === 401) throw new SessionExpiredError("Session expired");
  if (!response.ok) throw new Error(`Dashboard request failed (${response.status})`);
  return response.json();
}

async function load(signal: AbortSignal) {
  const response = await fetch(backendUrl("/api/dashboard"), { ...cookieRequestOptions, signal });
  return readJson<DashboardData>(response);
}

function patchOptions(body: object) {
  return {
    ...cookieRequestOptions,
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}

export const dashboardApi = {
  load,
  async saveName(name: string) {
    return readJson<Profile>(await fetch(backendUrl("/api/dashboard/profile"), patchOptions({ name })));
  },
  async savePreferences(preferences: CheckoutPreferences) {
    return readJson<CheckoutPreferences>(await fetch(backendUrl("/api/dashboard/preferences"), patchOptions(preferences)));
  },
};
