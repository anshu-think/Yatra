"use client";

import { useEffect, useRef, type ReactNode } from "react";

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
  level?: "css";
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host || level === "css") return;
    let stop = () => {};
    let dead = false;

    const sync = () => {
      stop();
      stop = () => {};
      if (document.documentElement.dataset.glass !== "webgl") return;
      void import("@/lib/liquid-glass/session").then((mod) => {
        if (dead || document.documentElement.dataset.glass !== "webgl") return;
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
