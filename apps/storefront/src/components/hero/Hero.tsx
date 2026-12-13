"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  EXPLORE_HREF,
  HERO_SCENES,
  clipSources,
  heroTiming,
  pickClipFile,
  posterSrc,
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
  const [wide, setWide] = useState(false);
  const busy = phase !== "still";
  const timers = useRef<number[]>([]);
  const root = useRef<HTMLElement>(null);
  const forwardControl = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const endState = useRef(false);
  const clipTarget = useRef<SceneId | null>(null);
  const fadeLock = useRef(false);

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
    fadeLock.current = false;
    clipTarget.current = null;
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
      if (fadeLock.current) return;
      fadeLock.current = true;
      clearTimers();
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

  const armClipFallback = useCallback(
    (next: SceneId, ms: number) => {
      clearTimers();
      const id = window.setTimeout(() => beginCrossfade(next), ms);
      timers.current.push(id);
    },
    [beginCrossfade]
  );

  const go = useCallback(
    (direction: "forward" | "back", target?: SceneId) => {
      if (busy) return;
      const next = target ?? (direction === "forward" ? nextScene(current) : previousScene(current));
      if (!next) return;
      clearTimers();
      const scene = sceneById(current);
      if (direction === "back" || reduce || !hasClip(scene)) {
        beginCrossfade(next);
        return;
      }
      clipTarget.current = next;
      setPhase("clip");
      armClipFallback(next, scene.clip.durationMs);
    },
    [armClipFallback, beginCrossfade, busy, current, reduce]
  );

  const onClipMetadata = (event: React.SyntheticEvent<HTMLVideoElement>) => {
    const next = clipTarget.current;
    if (!next || fadeLock.current) return;
    const seconds = event.currentTarget.duration;
    if (!Number.isFinite(seconds) || seconds <= 0) return;
    const remain = Math.max(0, seconds - event.currentTarget.currentTime);
    armClipFallback(next, Math.round(remain * 1000));
  };

  const onClipEnded = () => {
    const next = clipTarget.current;
    if (!next) return;
    beginCrossfade(next);
  };

  useEffect(() => {
    if (phase !== "clip") return;
    const video = root.current?.querySelector("video");
    if (!video) return;
    const start = () => {
      void video.play().catch(() => undefined);
    };
    if (video.readyState >= 2) start();
    else video.addEventListener("canplay", start, { once: true });
    return () => video.removeEventListener("canplay", start);
  }, [phase]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const sync = () => setWide(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const reduceNow =
      reduce ||
      readReduceMotion() ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (phase !== "still" || reduceNow) return;
    let cancelled = false;
    const videos: HTMLVideoElement[] = [];
    const following = nextScene(current);

    const preloadFile = (file: string) => {
      const video = document.createElement("video");
      video.preload = "auto";
      video.muted = true;
      video.playsInline = true;
      video.src = file;
      video.load();
      videos.push(video);
    };

    const preloadClips = () => {
      if (cancelled) return;
      preloadFile(pickClipFile(sceneById(current).clip));
      if (!following) return;
      const next = sceneById(following);
      const image = new Image();
      image.src = next.still.preloadSrc;
      preloadFile(pickClipFile(next.clip));
    };

    if (current === "opening") {
      const plate = root.current?.querySelector("img");
      if (plate && plate.complete && plate.naturalWidth > 0) {
        const id = window.setTimeout(preloadClips, 0);
        return () => {
          cancelled = true;
          window.clearTimeout(id);
          videos.forEach((node) => node.remove());
        };
      }
      plate?.addEventListener("load", preloadClips, { once: true });
      return () => {
        cancelled = true;
        plate?.removeEventListener("load", preloadClips);
        videos.forEach((node) => node.remove());
      };
    }

    preloadClips();
    return () => {
      cancelled = true;
      videos.forEach((node) => node.remove());
    };
  }, [current, phase, reduce]);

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
            preload="none"
            poster={posterSrc(scene.still, wide)}
            onLoadedMetadata={onClipMetadata}
            onEnded={onClipEnded}
            onError={(event) => {
              if (event.target !== event.currentTarget) return;
              const next = clipTarget.current;
              if (next) beginCrossfade(next);
            }}
          >
            {clipSources(scene.clip).map((source) => (
              <source key={source.src} src={source.src} type={source.type} media={source.media} />
            ))}
          </video>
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
