export const MOTION_KEY = "yatra-reduce-motion";
export const MOTION_EVENT = "yatra-reduce-motion";

export function readReduceMotion() {
  if (typeof window === "undefined") return false;
  const stored = window.localStorage.getItem(MOTION_KEY);
  if (stored === "1") return true;
  if (stored === "0") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function writeReduceMotion(on: boolean) {
  window.localStorage.setItem(MOTION_KEY, on ? "1" : "0");
  window.dispatchEvent(new Event(MOTION_EVENT));
}
