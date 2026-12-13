import { Container } from "./container.js";

const CAP = 6;
const BUTTON = {
  blurRadius: 4,
  edgeIntensity: 0.01,
  rimIntensity: 0.04,
  baseIntensity: 0.005,
  rippleEffect: 0,
  cornerBoost: 0.02,
  edgeDistance: 0.15,
  rimDistance: 0.8,
  baseDistance: 0.1,
};
const CARD = {
  blurRadius: 5,
  edgeIntensity: 0.008,
  rimIntensity: 0.03,
  baseIntensity: 0.005,
  rippleEffect: 0,
  cornerBoost: 0.02,
  edgeDistance: 0.15,
  rimDistance: 0.8,
  baseDistance: 0.1,
};

const live = new Set();
let snapshot = null;
let capturing = null;
let html2canvasPromise = null;
let resizeTimer = 0;

function loadHtml2Canvas() {
  if (!html2canvasPromise) {
    html2canvasPromise = import("html2canvas").then((mod) => mod.default);
  }
  return html2canvasPromise;
}

function ignore(element) {
  return (
    element.classList?.contains("glass-host") ||
    element.classList?.contains("glass-canvas") ||
    element.classList?.contains("pack-canvas") ||
    element.classList?.contains("story-fog-live") ||
    element.tagName === "CANVAS" ||
    element.tagName === "VIDEO"
  );
}

export function lastSnapshotMs() {
  return snapshot?.ms ?? null;
}

export async function captureSharedSnapshot() {
  if (capturing) return capturing;
  capturing = (async () => {
    const started = performance.now();
    const html2canvas = await loadHtml2Canvas();
    const canvas = await html2canvas(document.body, {
      scale: 1,
      useCORS: true,
      allowTaint: true,
      backgroundColor: "#F4ECDD",
      ignoreElements: ignore,
    });
    const ms = Math.round(performance.now() - started);
    snapshot = { canvas, ms };
    Container.pageSnapshot = canvas;
    for (const entry of live) {
      if (entry.glass.webglInitialized) entry.glass.refreshSnapshot();
      else entry.glass.initWebGL();
    }
    console.info(`glass snapshot ${ms}ms`);
    return ms;
  })();
  try {
    return await capturing;
  } finally {
    capturing = null;
  }
}

function controlsFor(kind) {
  return kind === "card" ? CARD : BUTTON;
}

function radiusFor(host, shape) {
  if (shape === "pill") return Math.max(host.getBoundingClientRect().height / 2, 8);
  if (shape === "card") return 12;
  return 8;
}

export function attach(host, { shape, kind }) {
  if (host.dataset.glassLevel === "css") return () => {};
  if (document.documentElement.dataset.glass !== "webgl") return () => {};

  let glass = null;
  let onScreen = false;

  const mount = () => {
    if (glass || !onScreen) return;
    if (live.size >= CAP) {
      host.dataset.glassLevel = "css";
      return;
    }
    const tint = kind === "card" ? 0.12 : 0.15;
    glass = new Container({
      host,
      type: shape === "pill" ? "pill" : "rounded",
      borderRadius: radiusFor(host, shape),
      tintOpacity: tint,
      warp: false,
      controls: controlsFor(kind),
      manageSnapshot: false,
    });
    live.add({ host, glass });
    host.dataset.glassLive = "true";
    requestAnimationFrame(() => {
      if (glass.destroyed) return;
      if (snapshot) glass.initWebGL();
      else void captureSharedSnapshot();
    });
  };

  const unmount = () => {
    if (!glass) return;
    for (const entry of live) {
      if (entry.glass === glass) {
        live.delete(entry);
        break;
      }
    }
    glass.destroy();
    glass = null;
    delete host.dataset.glassLive;
  };

  const observer = new IntersectionObserver(([entry]) => {
    onScreen = Boolean(entry?.isIntersecting);
    if (onScreen) mount();
    else unmount();
  });
  observer.observe(host);

  return () => {
    observer.disconnect();
    unmount();
  };
}

function schedule() {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => {
    if (live.size === 0) return;
    void captureSharedSnapshot();
  }, 200);
}

if (typeof window !== "undefined") {
  window.addEventListener("resize", schedule);
  window.addEventListener("yatra-hero-settled", () => {
    if (live.size === 0) return;
    void captureSharedSnapshot();
  });
}

export function retakeForRoute() {
  snapshot = null;
  Container.pageSnapshot = null;
  if (live.size === 0) return;
  void captureSharedSnapshot();
}
