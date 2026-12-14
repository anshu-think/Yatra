"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_EVENT, readReduceMotion } from "@/lib/motion";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

/** Sticky header and sticky jump tabs sit over the target. The heading has to clear both. */
function stickyCover() {
  let cover = 0;
  for (const selector of [".site-header", ".jump-tabs"]) {
    const el = document.querySelector(selector);
    if (!(el instanceof HTMLElement)) continue;
    const position = getComputedStyle(el).position;
    if (position === "sticky" || position === "fixed") cover += el.getBoundingClientRect().height;
  }
  return cover + 8;
}

function hashMarker(target: HTMLElement) {
  const heading = target.querySelector("h1, h2, h3");
  return heading instanceof HTMLElement ? heading : target;
}

function placeHashTarget(target: HTMLElement, lenis: Lenis | null) {
  const top = Math.max(0, window.scrollY + hashMarker(target).getBoundingClientRect().top - stickyCover());
  if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
  else window.scrollTo({ top, behavior: "auto" });
  return true;
}

export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const seen = useRef(false);
  const restoring = useRef(false);

  useEffect(() => {
    const reduced = () =>
      readReduceMotion() || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced()) return;

    const lenis = new Lenis({ anchors: false, autoRaf: false });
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
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;
      if (!url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      event.preventDefault();
      const previous = history.state && typeof history.state === "object" ? history.state : {};
      history.replaceState({ ...previous, yatraScroll: window.scrollY }, "");
      history.pushState({}, "", `${url.pathname}${url.search}${url.hash}`);
      const run = () => placeHashTarget(target, lenisRef.current);
      run();
      requestAnimationFrame(run);
    };
    const onHash = () => {
      if (restoring.current) return;
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      const target = document.getElementById(decodeURIComponent(hash));
      if (!target) return;
      placeHashTarget(target, lenisRef.current);
      requestAnimationFrame(() => placeHashTarget(target, lenisRef.current));
    };
    const onPop = () => {
      restoring.current = true;
      const y =
        history.state && typeof history.state === "object" ? history.state.yatraScroll : undefined;
      if (typeof y === "number") {
        const lenis = lenisRef.current;
        if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
        else window.scrollTo({ top: y, behavior: "auto" });
      }
      window.setTimeout(() => {
        restoring.current = false;
      }, 50);
    };
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", onPop);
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
      const cover = stickyCover();
      const landed = placeHashTarget(target, lenisRef.current);
      ScrollTrigger.refresh();
      return landed && Math.abs(hashMarker(target).getBoundingClientRect().top - cover) < 8;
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
