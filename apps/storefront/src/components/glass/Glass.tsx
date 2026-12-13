"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  CREAM,
  INK,
  MIN_LABEL_CONTRAST,
  blendOver,
  contrastRatio,
  cssGlassOverBlack,
  failingGlassLevel,
} from "./glass-contrast";

function readRgb(value: string): [number, number, number, number] | null {
  const match = value.match(/rgba?\(([^)]+)\)/);
  if (!match) return null;
  const parts = match[1].split(",").map((part) => Number(part.trim()));
  if (parts.length < 3 || parts.some((part) => Number.isNaN(part))) return null;
  return [parts[0], parts[1], parts[2], parts[3] ?? 1];
}

function nearCream(rgb: readonly number[]) {
  return CREAM.every((channel, index) => Math.abs(channel - rgb[index]) <= 2);
}

/** WebGL is only legal over an opaque #F4ECDD fill, with no image behind the label. */
function sitsOnPlainCream(el: HTMLElement) {
  let node: HTMLElement | null = el.parentElement;
  while (node) {
    const style = getComputedStyle(node);
    if (style.backgroundImage && style.backgroundImage !== "none") return false;
    const bg = readRgb(style.backgroundColor);
    if (bg && bg[3] >= 0.98) return nearCream(bg);
    node = node.parentElement;
  }
  return false;
}

export function Glass({
  children,
  kind = "button",
  shape = "rounded",
  level,
  className = "",
}: {
  children: ReactNode;
  kind?: "button" | "card";
  shape?: "pill" | "rounded" | "card";
  /** Repeated lists stay on the CSS glass, even on a desktop WebGL page. */
  level?: "css" | "webgl";
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [fallback, setFallback] = useState<"css" | "solid" | null>(null);
  const resolved = fallback ?? level;

  useEffect(() => {
    const host = ref.current;
    if (!host || fallback === "solid") return;
    const label = host.querySelector("a, button, h1, h2, h3, p");
    if (!(label instanceof HTMLElement)) return;
    const fg = readRgb(getComputedStyle(label).color) ?? [...INK, 1];
    if (resolved === "webgl" && (!sitsOnPlainCream(host) || contrastRatio(fg, CREAM) < MIN_LABEL_CONTRAST)) {
      setFallback(failingGlassLevel("webgl"));
      return;
    }
    const bg = readRgb(getComputedStyle(host).backgroundColor);
    if (!bg || bg[3] === 0) {
      if (cssGlassOverBlack(fg) < MIN_LABEL_CONTRAST) setFallback("solid");
      return;
    }
    const worst = blendOver(bg, [0, 0, 0]);
    if (contrastRatio(fg, worst) >= MIN_LABEL_CONTRAST) return;
    setFallback(resolved === "webgl" ? failingGlassLevel("webgl") : "solid");
  }, [fallback, resolved]);

  useEffect(() => {
    const host = ref.current;
    if (!host || resolved !== "webgl") return;
    let stop = () => {};
    let dead = false;

    const sync = () => {
      stop();
      stop = () => {};
      if (resolved !== "webgl") return;
      if (host.closest("[data-glass-lock='css']")) return;
      if (document.documentElement.dataset.glass === "solid") return;
      if (!sitsOnPlainCream(host)) return;
      void import("@/lib/liquid-glass/session").then((mod) => {
        if (dead || resolved !== "webgl") return;
        stop = mod.attach(host, { shape, kind });
      });
    };

    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-glass"],
    });
    return () => {
      dead = true;
      observer.disconnect();
      stop();
    };
  }, [kind, resolved, shape]);

  const Tag = kind === "card" ? "div" : "span";
  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement>}
      className={`glass-host glass-${kind} glass-${shape} ${className}`.trim()}
      data-glass-level={resolved}
    >
      {children}
    </Tag>
  );
}
