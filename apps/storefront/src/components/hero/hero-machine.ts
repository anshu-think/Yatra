import { HERO_SCENES, sceneIndex, type SceneId } from "./hero.config";

export type Move = "forward" | "back";

export function nextScene(id: SceneId): SceneId | null {
  const index = sceneIndex(id);
  if (index < 0 || index >= HERO_SCENES.length - 1) return null;
  return HERO_SCENES[index + 1].id;
}

export function previousScene(id: SceneId): SceneId | null {
  const index = sceneIndex(id);
  if (index <= 0) return null;
  return HERO_SCENES[index - 1].id;
}

/** Dot presses use a forward beat when the target is later, otherwise a back crossfade. */
export function moveToward(from: SceneId, to: SceneId): Move | null {
  const delta = sceneIndex(to) - sceneIndex(from);
  if (delta === 0) return null;
  return delta > 0 ? "forward" : "back";
}

export function hasClip(scene: { clip: { desktop: { mp4: string }; mobile: { mp4: string } } }) {
  return Boolean(scene.clip.desktop.mp4 || scene.clip.mobile.mp4);
}
