"use client";

import { useEffect } from "react";
import { MOTION_EVENT, readReduceMotion } from "@/lib/motion";

/** CSS glass is the default at every width. WebGL is never the page-wide mode. */
export function resolveGlassMode() {
  const override = new URLSearchParams(window.location.search).get("glass");
  if (override === "css" || override === "solid") return override;
  const reduceMotion =
    readReduceMotion() || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reduceTransparency = window.matchMedia("(prefers-reduced-transparency: reduce)").matches;
  const blur =
    CSS.supports("backdrop-filter", "blur(1px)") ||
    CSS.supports("-webkit-backdrop-filter", "blur(1px)");
  if (reduceMotion || reduceTransparency || !blur) return "solid";
  return "css";
}

export function GlassMode() {
  useEffect(() => {
    const apply = () => {
      document.documentElement.dataset.glass = resolveGlassMode();
    };
    apply();
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const transparency = window.matchMedia("(prefers-reduced-transparency: reduce)");
    motion.addEventListener("change", apply);
    transparency.addEventListener("change", apply);
    window.addEventListener(MOTION_EVENT, apply);
    return () => {
      motion.removeEventListener("change", apply);
      transparency.removeEventListener("change", apply);
      window.removeEventListener(MOTION_EVENT, apply);
    };
  }, []);

  return null;
}
