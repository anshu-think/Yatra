"use client";

import { useEffect, useState } from "react";
import BlurText from "@/components/bits/BlurText";
import { MOTION_EVENT, readReduceMotion } from "@/lib/motion";

export function SectionHeading({ children }: { children: string }) {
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

  if (reduce) return <h2>{children}</h2>;
  return <BlurText as="h2" text={children} />;
}
