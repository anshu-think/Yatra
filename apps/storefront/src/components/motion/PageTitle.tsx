"use client";

import { useEffect, useState } from "react";
import SplitText from "@/components/bits/SplitText";
import { MOTION_EVENT, readReduceMotion } from "@/lib/motion";

export function PageTitle({ children }: { children: string }) {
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

  if (reduce) return <h1>{children}</h1>;

  return (
    <h1>
      <span className="visually-hidden">{children}</span>
      <span aria-hidden="true">
        <SplitText text={children} tag="span" splitType="lines" trigger="load" />
      </span>
    </h1>
  );
}
