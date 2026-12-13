"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import FOG from "vanta/dist/vanta.fog.min";

type Effect = { destroy: () => void };

function createFog(options: Record<string, unknown>): Effect {
  const factory =
    typeof FOG === "function"
      ? FOG
      : (FOG as { default?: typeof FOG }).default;
  if (!factory) throw new Error("Vanta FOG did not load");
  return factory(options);
}

/** FOG runs on the storefront's three 0.187. A headless check drew a live canvas with both 0.187 and r134, so the Story chunk does not ship a second Three. */
export function StoryFog() {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = mount.current;
    if (!node) return;
    let current: Effect | null = null;

    const start = () => {
      if (current || !mount.current) return;
      current = createFog({
        el: mount.current,
        THREE,
        mouseControls: false,
        touchControls: false,
        gyroControls: false,
        baseColor: 0xf4ecdd,
        lowlightColor: 0xf1e6d6,
        midtoneColor: 0xefe4d3,
        highlightColor: 0xeddfcd,
        blurFactor: 0.75,
        speed: 0.3,
        zoom: 1.0,
      });
    };

    const stop = () => {
      current?.destroy();
      current = null;
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) start();
      else stop();
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      stop();
      node.querySelectorAll("canvas").forEach((canvas) => canvas.remove());
    };
  }, []);

  return <div ref={mount} className="story-fog-live" />;
}
