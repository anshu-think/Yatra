"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_EVENT, readReduceMotion } from "@/lib/motion";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const seen = useRef(false);

  useEffect(() => {
    const reduced = () =>
      readReduceMotion() || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced()) return;

    const lenis = new Lenis({ anchors: true, autoRaf: false });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onMotion = () => {
      if (!reduced()) return;
      lenis.destroy();
      lenisRef.current = null;
      gsap.ticker.remove(tick);
    };
    window.addEventListener(MOTION_EVENT, onMotion);
    return () => {
      window.removeEventListener(MOTION_EVENT, onMotion);
      lenis.destroy();
      lenisRef.current = null;
      gsap.ticker.remove(tick);
    };
  }, []);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    const target = hash ? document.getElementById(decodeURIComponent(hash)) : null;
    if (target && lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -80 });
    } else if (seen.current && lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    seen.current = true;
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}
