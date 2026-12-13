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
});
