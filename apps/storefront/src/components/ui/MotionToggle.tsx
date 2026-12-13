"use client";

import { useEffect, useState } from "react";
import { Glass } from "@/components/glass/Glass";
import { MOTION_EVENT, readReduceMotion, writeReduceMotion } from "@/lib/motion";

export function MotionToggle() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const sync = () => setOn(readReduceMotion());
    sync();
    window.addEventListener(MOTION_EVENT, sync);
    return () => window.removeEventListener(MOTION_EVENT, sync);
  }, []);
  return (
    <Glass shape="rounded" level="css">
      <button
        type="button"
        className="btn btn-inverted"
        aria-pressed={on}
        onClick={() => writeReduceMotion(!on)}
      >
        Reduce motion
      </button>
    </Glass>
  );
}
