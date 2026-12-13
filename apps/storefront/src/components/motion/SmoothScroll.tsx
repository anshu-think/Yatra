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
    let frames = 0;
    let observer: ResizeObserver | undefined;

    const align = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) {
        if (seen.current) lenisRef.current?.scrollTo(0, { immediate: true });
        ScrollTrigger.refresh();
        return true;
      }
      const target = document.getElementById(decodeURIComponent(hash));
      if (!target) return false;
      const top = window.scrollY + target.getBoundingClientRect().top - 16;
      if (lenisRef.current) lenisRef.current.scrollTo(Math.max(0, top), { force: true });
      else window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
      ScrollTrigger.refresh();
      return Math.abs(target.getBoundingClientRect().top - 16) < 8;
    };

    const tick = () => {
      const done = align();
      frames += 1;
      if (!done && frames < 12) requestAnimationFrame(tick);
    };

    seen.current = true;
    tick();
    if (window.location.hash) {
      observer = new ResizeObserver(() => align());
      observer.observe(document.documentElement);
    }
    const stop = window.setTimeout(() => observer?.disconnect(), 2500);
    return () => {
      observer?.disconnect();
      window.clearTimeout(stop);
    };
  }, [pathname]);

  return null;
}
