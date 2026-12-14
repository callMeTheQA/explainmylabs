import { UNLOCK_STORAGE_KEY } from "./types";

/** Session unlock only — clears when the tab/window closes. */
export function readStoredUnlockToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.sessionStorage.getItem(UNLOCK_STORAGE_KEY);
}

export function storeUnlockToken(token: string) {
  window.sessionStorage.setItem(UNLOCK_STORAGE_KEY, token);
  window.dispatchEvent(new Event("explainmylabs-unlocked"));
}
