"use client";

import { useSyncExternalStore } from "react";

const key = "hasansabah.favorites.v1";
let fallback = "";

function readFavorites() {
  try {
    return window.localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

function subscribeToFavorites(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(key, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(key, onChange);
  };
}

export function useShopFavorites() {
  const snapshot = useSyncExternalStore(subscribeToFavorites, readFavorites, () => "");
  return snapshot ? snapshot.split(",") : [];
}

export function toggleShopFavorite(id: string) {
  const favorites = new Set(readFavorites().split(",").filter(Boolean));
  if (favorites.has(id)) favorites.delete(id);
  else favorites.add(id);
  fallback = [...favorites].join(",");
  try {
    window.localStorage.setItem(key, fallback);
  } catch {
    // Keep favorites available for the current page when storage is disabled.
  }
  window.dispatchEvent(new Event(key));
}

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

export function useFavoritesView() {
  return useSyncExternalStore(subscribeToHash, () => window.location.hash === "#favorites", () => false);
}
