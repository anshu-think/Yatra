import { describe, expect, it } from "vitest";
import { HERO_SCENES } from "./hero.config";
import { moveToward, nextScene, previousScene } from "./hero-machine";

describe("hero machine", () => {
  it("steps opening forward into Ram Niwas and stops after Kashi Ghat", () => {
    expect(nextScene("opening")).toBe("ram-niwas");
    expect(nextScene("kashi-ghat")).toBeNull();
    expect(previousScene("ram-niwas")).toBe("opening");
    expect(previousScene("opening")).toBeNull();
  });

  it("treats a later dot as forward and an earlier dot as back", () => {
    expect(moveToward("opening", "vrindavan-kunj")).toBe("forward");
    expect(moveToward("kashi-ghat", "parvath-buti")).toBe("back");
    expect(moveToward("ram-niwas", "ram-niwas")).toBeNull();
  });

  it("points Start your Yatra at the listing, not /shop", () => {
    expect(HERO_SCENES.map((scene) => scene.href)).toEqual([
      "/products",
      "/products#ram-niwas",
      "/products#parvath-buti",
      "/products#vrindavan-kunj",
      "/products#kashi-ghat",
    ]);
    expect(HERO_SCENES.every((scene) => !scene.href.includes("/shop"))).toBe(true);
  });

  it("serves approved stills and the measured sniff-clip durations", () => {
    expect(HERO_SCENES.map((scene) => scene.still.src)).toEqual([
      "/hero/p0-1600.webp",
      "/hero/h1-1600.webp",
      "/hero/h2-1600.webp",
      "/hero/h3-1600.webp",
      "/hero/h4-1600.webp",
    ]);
    expect(HERO_SCENES.map((scene) => scene.clip.durationMs)).toEqual([2792, 2958, 2792, 2958, 2958]);
    expect(HERO_SCENES.every((scene) => scene.clip.desktop.mp4.endsWith(".mp4"))).toBe(true);
    expect(HERO_SCENES.every((scene) => scene.still.alt.length > 0 && scene.still.alt.length <= 125)).toBe(
      true
    );
  });
});
