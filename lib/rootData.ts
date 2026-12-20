"use client";
import { useSyncExternalStore } from "react";

type Key = "theme" | "palette";

const subscribe = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-palette"] });
  return () => mo.disconnect();
};

/** Reads <html data-theme / data-palette>, kept in sync with changes; `fallback` during server render. */
export function useRootData(key: Key, fallback: string) {
  return useSyncExternalStore(subscribe, () => document.documentElement.dataset[key] || fallback, () => fallback);
}

/** Sets <html data-*> and remembers it in localStorage. */
export function setRootData(key: Key, value: string) {
  document.documentElement.dataset[key] = value;
  try { localStorage.setItem(key, value); } catch { /* storage unavailable */ }
}

const subscribeScroll = (cb: () => void) => {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
};
/** True once the page is scrolled past `y` pixels. */
export function useScrolledPast(y: number) {
  return useSyncExternalStore(subscribeScroll, () => window.scrollY > y, () => false);
}

