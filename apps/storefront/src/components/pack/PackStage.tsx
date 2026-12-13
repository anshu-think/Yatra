"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { readReduceMotion, MOTION_EVENT } from "@/lib/motion";
import { canUseWebGL, detectPackTier, type PackMode } from "./detect";
import { CAPTIONS, SECTION_SVH, getPackPose } from "./timeline";

const PackCanvas = dynamic(() => import("./PackCanvas"), { ssr: false });

export function PackStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<PackMode>("static-ssr");
  const [progress, setProgress] = useState(0);
  const [openPoster, setOpenPoster] = useState(false);
  const [allow3d, setAllow3d] = useState(false);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reducedNow = () => readReduceMotion();
    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    const apply = () => {
      setMode(
        detectPackTier({
          reducedMotion: reducedNow(),
          webgl: canUseWebGL(),
          saveData: connection?.saveData,
          effectiveType: connection?.effectiveType,
          viewportWidth: window.innerWidth,
          deviceMemory: (navigator as Navigator & { deviceMemory?: number }).deviceMemory,
          hardwareConcurrency: navigator.hardwareConcurrency,
          coarsePointer: window.matchMedia("(pointer: coarse)").matches,
        })
      );
    };
    apply();
    motion.addEventListener("change", apply);
    window.addEventListener(MOTION_EVENT, apply);
    window.addEventListener("resize", apply);
    return () => {
      motion.removeEventListener("change", apply);
      window.removeEventListener(MOTION_EVENT, apply);
      window.removeEventListener("resize", apply);
    };
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setNear(true);
      },
      { rootMargin: "200% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const threeMode = near && (mode === "3d-full" || mode === "3d-lite" || allow3d);
  const lite = mode === "3d-lite" || (allow3d && mode !== "3d-full");

  useEffect(() => {
    if (!threeMode) return;
    const onScroll = () => {
      const node = sectionRef.current;
      if (!node) return;
      const total = node.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-node.getBoundingClientRect().top, 0), Math.max(total, 0));
      setProgress(total <= 0 ? 0 : scrolled / total);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threeMode]);

  const pose = getPackPose(progress);
  const caption = CAPTIONS[pose.caption - 1];
  const poster = openPoster
    ? "/images/pack/poster-open.svg"
    : "/images/pack/poster-closed.svg";

  return (
    <section
      ref={sectionRef}
      id="pack"
      className={threeMode ? "pack-pin" : "section"}
      data-pack-mode={allow3d && mode.startsWith("static") ? "3d-lite" : mode}
      data-pack-svh={threeMode ? (lite ? SECTION_SVH.lite : SECTION_SVH.full) : 0}
      aria-label="Pack"
    >
      <div className={threeMode ? "pack-sticky" : "container pack-static"}>
        <img
          className="pack-poster"
          src={poster}
          alt="A closed Yatra incense pack and the same pack open, showing the sticks inside (placeholder artwork)"
          width={1200}
          height={800}
          hidden={threeMode}
        />
        {threeMode ? <PackCanvas progress={progress} lite={lite} /> : null}
        <div className="pack-copy">
          <h2>PLACEHOLDER: A pack made to be opened.</h2>
          <p data-placeholder="true">{caption}</p>
          <ul className="visually-hidden">
            {CAPTIONS.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          {!threeMode ? (
            <button
              type="button"
              className="btn btn-secondary"
              aria-pressed={openPoster}
              onClick={() => setOpenPoster((value) => !value)}
            >
              {openPoster ? "Show closed pack" : "Show open pack"}
            </button>
          ) : null}
          {mode === "static-slow-network" && !allow3d ? (
            <button type="button" className="btn btn-secondary" onClick={() => setAllow3d(true)}>
              View in 3D
            </button>
          ) : null}
          <p>
            <Link className="btn btn-primary" href="/products">
              Shop Yatra
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
