"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  EXPLORE_HREF,
  HERO_SCENES,
  heroTiming,
  sceneById,
  type SceneId,
} from "./hero.config";
import { hasClip, moveToward, nextScene, previousScene } from "./hero-machine";
import { Glass } from "@/components/glass/Glass";
import { MOTION_EVENT, readReduceMotion } from "@/lib/motion";

const DOTS = HERO_SCENES.filter((scene) => scene.collectionIndex !== null);

export function Hero() {
  const [current, setCurrent] = useState<SceneId>("opening");
  const [incoming, setIncoming] = useState<SceneId | null>(null);
  const [phase, setPhase] = useState<"still" | "clip" | "crossfade">("still");
  const [reduce, setReduce] = useState(false);
  const [announce, setAnnounce] = useState("");
  const busy = phase !== "still";
  const timers = useRef<number[]>([]);
  const root = useRef<HTMLElement>(null);
  const forwardControl = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const endState = useRef(false);

  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  useEffect(() => {
    const sync = () => setReduce(readReduceMotion());
    sync();
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    media.addEventListener("change", sync);
    window.addEventListener(MOTION_EVENT, sync);
    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener(MOTION_EVENT, sync);
      clearTimers();
    };
  }, []);

  const finish = useCallback((next: SceneId) => {
    setCurrent(next);
    setIncoming(null);
    setPhase("still");
    const scene = sceneById(next);
    if (scene.collectionIndex) {
      setAnnounce(`Scene ${scene.collectionIndex} of 4: ${scene.name}`);
    } else {
      setAnnounce("Opening scene");
    }
    window.dispatchEvent(new Event("yatra-hero-settled"));
  }, []);

  const beginCrossfade = useCallback(
    (next: SceneId) => {
      const duration = reduce ? heroTiming.reducedCrossfadeMs : heroTiming.crossfadeMs;
      setIncoming(next);
      setPhase("crossfade");
      if (duration === 0) {
        finish(next);
        return;
      }
      const id = window.setTimeout(() => finish(next), duration);
      timers.current.push(id);
    },
    [finish, reduce]
  );

  const go = useCallback(
    (direction: "forward" | "back", target?: SceneId) => {
      if (busy) return;
      const next = target ?? (direction === "forward" ? nextScene(current) : previousScene(current));
      if (!next) return;
      clearTimers();
      const scene = sceneById(current);
      if (direction === "back" || reduce) {
        beginCrossfade(next);
        return;
      }
      setPhase("clip");
      const id = window.setTimeout(() => beginCrossfade(next), heroTiming.clipDurationMs);
      timers.current.push(id);
      if (!hasClip(scene)) return;
    },
    [beginCrossfade, busy, current, reduce]
  );

  useEffect(() => {
    const scene = sceneById(current);
    const following = nextScene(current);
    const preload: HTMLElement[] = [];
    if (scene.clipMp4 || scene.clipWebm) {
      const video = document.createElement("video");
      video.preload = "auto";
      video.muted = true;
      if (scene.clipWebm) {
        const source = document.createElement("source");
        source.src = scene.clipWebm;
        source.type = "video/webm";
        video.appendChild(source);
      }
      if (scene.clipMp4) {
        const source = document.createElement("source");
        source.src = scene.clipMp4;
        source.type = "video/mp4";
        video.appendChild(source);
      }
      video.load();
      preload.push(video);
    }
    if (following) {
      const next = sceneById(following);
      const image = new Image();
      image.sizes = "100vw";
      image.srcset = next.still.avif;
      image.src = next.still.preloadSrc;
    }
    return () => {
      preload.forEach((node) => node.remove());
    };
  }, [current]);

  function onKey(event: React.KeyboardEvent) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go("forward");
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go("back");
    }
  }

  const scene = sceneById(current);
  const shown = incoming ? sceneById(incoming) : scene;
  const atEnd = current === "kashi-ghat";
  const opening = current === "opening";

  useEffect(() => {
    const enteredEnd = atEnd && !endState.current;
    endState.current = atEnd;
    if (!enteredEnd) return;
    if (document.activeElement === document.body) {
      forwardControl.current?.focus();
    }
  }, [atEnd]);

  return (
    <section
      ref={root}
      className="hero"
      data-glass-lock="css"
      aria-busy={busy}
      data-hero-phase={phase}
      data-hero-scene={current}
    >
      <div className="hero-frame">
        <Plate sceneId={current} priority={current === "opening"} />
        {incoming ? <Plate sceneId={incoming} entering /> : null}
        {phase === "clip" && hasClip(scene) ? (
          <video
            className="hero-clip"
            muted
            playsInline
            autoPlay
            poster={scene.still.src}
            onError={() => beginCrossfade(nextScene(current) ?? current)}
          >
            {scene.clipWebm ? <source src={scene.clipWebm} type="video/webm" /> : null}
            {scene.clipMp4 ? <source src={scene.clipMp4} type="video/mp4" /> : null}
          </video>
        ) : null}
        {phase === "clip" && !hasClip(scene) ? (
          <p className="hero-clip-placeholder">PLACEHOLDER clip</p>
        ) : null}
        <p className="hero-chip">{shown.chip}</p>
        {shown.notes ? <p className="hero-notes">{shown.notes}</p> : null}
        <div
          className="hero-controls"
          data-hero-controls
          onKeyDown={onKey}
        >
          {!opening ? (
            <Glass shape="rounded">
              <button
                type="button"
                className="hero-arrow"
                aria-label={`Previous scene: ${previousScene(current) === "opening" ? "Opening" : sceneById(previousScene(current) as SceneId).name}`}
                onClick={() => go("back")}
              >
                <span aria-hidden="true">&lt;</span>
              </button>
            </Glass>
          ) : null}
          <Glass shape="pill">
            <Link
              className="hero-start"
              href={scene.href}
              aria-describedby="hero-start-hint"
            >
              Start your Yatra
            </Link>
          </Glass>
          <span id="hero-start-hint" className="visually-hidden">
            {opening
              ? "Opens the shop"
              : `Opens the shop at ${scene.name}`}
          </span>
          {atEnd ? (
            <Glass shape="pill">
              <Link
                ref={forwardControl as React.Ref<HTMLAnchorElement>}
                className="hero-explore"
                href={EXPLORE_HREF}
              >
                Explore the collections
              </Link>
            </Glass>
          ) : (
            <Glass shape="rounded">
              <button
                ref={forwardControl as React.Ref<HTMLButtonElement>}
                type="button"
                className="hero-arrow"
                aria-label={`Next scene: ${sceneById(nextScene(current) as SceneId).name}`}
                onClick={() => go("forward")}
              >
                <span aria-hidden="true">&gt;</span>
              </button>
            </Glass>
          )}
          <div className="hero-dots" role="group" aria-label="Choose a collection scene">
            {DOTS.map((dot) => (
              <Glass key={dot.id} shape="rounded">
              <button
                type="button"
                className="hero-dot"
                aria-label={`${dot.name}, scene ${dot.collectionIndex} of 4`}
                aria-current={current === dot.id ? "true" : undefined}
                onClick={() => {
                  const direction = moveToward(current, dot.id);
                  if (!direction) return;
                  go(direction, dot.id);
                }}
              />
              </Glass>
            ))}
          </div>
        </div>
      </div>
      <p className="visually-hidden" aria-live="polite">
        {announce}
      </p>
    </section>
  );
}

function Plate({
  sceneId,
  priority = false,
  entering = false,
}: {
  sceneId: SceneId;
  priority?: boolean;
  entering?: boolean;
}) {
  const scene = sceneById(sceneId);
  return (
    <div
      className={entering ? "hero-plate is-entering" : "hero-plate"}
      data-scene={sceneId}
      aria-hidden={entering ? true : undefined}
    >
      <picture>
        <source type="image/avif" srcSet={scene.still.avif} sizes="100vw" />
        <source type="image/webp" srcSet={scene.still.webp} sizes="100vw" />
        <img
          src={scene.still.src}
          alt={scene.still.alt}
          width={scene.still.width}
          height={scene.still.height}
          sizes="100vw"
          fetchPriority={priority ? "high" : "auto"}
          loading="eager"
          decoding="async"
        />
      </picture>
    </div>
  );
}
