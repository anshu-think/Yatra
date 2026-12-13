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

/** Uniform cream. WebGL is only allowed over #F4ECDD, so no page screenshot is taken. */
function creamPlate() {
  const canvas = document.createElement("canvas");
  canvas.width = 8;
  canvas.height = 8;
  const context = canvas.getContext("2d");
  if (context) {
    context.fillStyle = "#F4ECDD";
    context.fillRect(0, 0, 8, 8);
  }
  return canvas;
}

export function lastSnapshotMs() {
  return snapshot?.ms ?? null;
}

export function captureSharedSnapshot() {
  const started = performance.now();
  const canvas = creamPlate();
  const ms = Math.round(performance.now() - started);
  snapshot = { canvas, ms };
  Container.pageSnapshot = canvas;
  for (const entry of live) {
    if (entry.glass.webglInitialized) entry.glass.refreshSnapshot();
    else entry.glass.initWebGL();
  }
  return ms;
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
  if (host.dataset.glassLevel !== "webgl") return () => {};
  if (host.closest("[data-glass-lock='css']")) return () => {};
  if (document.documentElement.dataset.glass === "solid") return () => {};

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
    else captureSharedSnapshot();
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

export function retakeForRoute() {
  if (live.size === 0) return;
  captureSharedSnapshot();
}
