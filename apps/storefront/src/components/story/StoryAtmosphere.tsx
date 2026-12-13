"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { MOTION_EVENT, readReduceMotion } from "@/lib/motion";

const StoryFog = dynamic(() => import("./StoryFog").then((mod) => mod.StoryFog), {
  ssr: false,
});

export function StoryAtmosphere() {
  const [live, setLive] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1200px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setLive(wide.matches && !readReduceMotion() && !motion.matches);
    sync();
    wide.addEventListener("change", sync);
    motion.addEventListener("change", sync);
    window.addEventListener(MOTION_EVENT, sync);
    return () => {
      wide.removeEventListener("change", sync);
      motion.removeEventListener("change", sync);
      window.removeEventListener(MOTION_EVENT, sync);
    };
  }, []);

  return (
    <div className="story-fog" aria-hidden="true">
      <img
        className="story-fog-still"
        src="/images/story/story-fog-static.webp"
        alt=""
        width={1920}
        height={1080}
      />
      {live ? <StoryFog /> : null}
    </div>
  );
}
