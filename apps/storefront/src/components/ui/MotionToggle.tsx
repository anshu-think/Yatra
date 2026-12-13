"use client";

import { useEffect, useState } from "react";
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
    <button
      type="button"
      className="btn btn-inverted"
      aria-pressed={on}
      onClick={() => writeReduceMotion(!on)}
    >
      Reduce motion
    </button>
  );
}
