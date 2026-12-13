"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { MOTION_EVENT, readReduceMotion } from "@/lib/motion";

function webglAvailable() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"));
  } catch {
    return false;
  }
}

export function resolveGlassMode() {
  const override = new URLSearchParams(window.location.search).get("glass");
  if (override === "webgl" || override === "css" || override === "solid") return override;
  const reduceMotion =
    readReduceMotion() || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reduceTransparency = window.matchMedia("(prefers-reduced-transparency: reduce)").matches;
  const blur =
    CSS.supports("backdrop-filter", "blur(1px)") || CSS.supports("-webkit-backdrop-filter", "blur(1px)");
  const wide = window.matchMedia("(min-width: 1024px)").matches;
  const webgl = webglAvailable();
  if (reduceMotion || reduceTransparency || (!blur && !webgl)) return "solid";
  if (wide && webgl) return "webgl";
  return "css";
}

export function GlassMode() {
  const pathname = usePathname();
  const seen = useRef(false);

  useEffect(() => {
    const apply = () => {
      document.documentElement.dataset.glass = resolveGlassMode();
    };
    apply();
    const wide = window.matchMedia("(min-width: 1024px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const transparency = window.matchMedia("(prefers-reduced-transparency: reduce)");
    wide.addEventListener("change", apply);
    motion.addEventListener("change", apply);
    transparency.addEventListener("change", apply);
    window.addEventListener(MOTION_EVENT, apply);
    return () => {
      wide.removeEventListener("change", apply);
      motion.removeEventListener("change", apply);
      transparency.removeEventListener("change", apply);
      window.removeEventListener(MOTION_EVENT, apply);
    };
  }, []);

  useEffect(() => {
    if (!seen.current) {
      seen.current = true;
      return;
    }
    if (document.documentElement.dataset.glass !== "webgl") return;
    void import("@/lib/liquid-glass/session").then((mod) => mod.retakeForRoute());
  }, [pathname]);

  return null;
}
