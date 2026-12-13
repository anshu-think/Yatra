"use client";

import { useEffect, useRef, type ReactNode } from "react";

function readRgb(value: string): [number, number, number, number] | null {
  const match = value.match(/rgba?\(([^)]+)\)/);
  if (!match) return null;
  const parts = match[1].split(",").map((part) => Number(part.trim()));
  if (parts.length < 3 || parts.some((part) => Number.isNaN(part))) return null;
  return [parts[0], parts[1], parts[2], parts[3] ?? 1];
}

function blend(color: [number, number, number, number], under: [number, number, number]) {
  const alpha = color[3];
  return [
    color[0] * alpha + under[0] * (1 - alpha),
    color[1] * alpha + under[1] * (1 - alpha),
    color[2] * alpha + under[2] * (1 - alpha),
  ] as [number, number, number];
}

function channel(value: number) {
  const s = value / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

function contrast(fg: [number, number, number, number], bg: [number, number, number]) {
  const a = 0.2126 * channel(fg[0]) + 0.7152 * channel(fg[1]) + 0.0722 * channel(fg[2]);
  const b = 0.2126 * channel(bg[0]) + 0.7152 * channel(bg[1]) + 0.0722 * channel(bg[2]);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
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

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const label = host.querySelector("a, button, h1, h2, h3, p");
    if (!(label instanceof HTMLElement)) return;
    const fg = readRgb(getComputedStyle(label).color);
    const bg = readRgb(getComputedStyle(host).backgroundColor);
    if (!fg || !bg) return;
    const worst = blend(bg, [0, 0, 0]);
    if (contrast(fg, worst) >= 4.5) return;
    host.dataset.glassLevel = "solid";
  }, []);

  useEffect(() => {
    const host = ref.current;
    if (!host || level !== "webgl") return;
    let stop = () => {};
    let dead = false;

    const sync = () => {
      stop();
      stop = () => {};
      if (level !== "webgl") return;
      if (host.closest("[data-glass-lock='css']")) return;
      if (document.documentElement.dataset.glass === "solid") return;
      void import("@/lib/liquid-glass/session").then((mod) => {
        if (dead || level !== "webgl") return;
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
  }, [kind, level, shape]);

  const Tag = kind === "card" ? "div" : "span";
  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement>}
      className={`glass-host glass-${kind} glass-${shape} ${className}`.trim()}
      data-glass-level={level}
    >
      {children}
    </Tag>
  );
}
