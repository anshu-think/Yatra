"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import Magnet from "@/components/bits/Magnet";
import { MOTION_EVENT, readReduceMotion } from "@/lib/motion";

export function MagnetButton({
  children,
  className,
  href,
}: {
  children: ReactNode;
  className: string;
  href?: string;
}) {
  const [reduce, setReduce] = useState(true);

  useEffect(() => {
    const sync = () => setReduce(readReduceMotion());
    sync();
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    media.addEventListener("change", sync);
    window.addEventListener(MOTION_EVENT, sync);
    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener(MOTION_EVENT, sync);
    };
  }, []);

  const control = href ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <button className={className} type="submit">
      {children}
    </button>
  );

  if (reduce) return control;

  return (
    <Magnet magnetStrength={8} padding={40}>
      {control}
    </Magnet>
  );
}
