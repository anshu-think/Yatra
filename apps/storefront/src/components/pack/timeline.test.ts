import { describe, expect, it } from "vitest";
import { getPackPose } from "./timeline";

describe("getPackPose", () => {
  it("matches the closed and settled ends", () => {
    const start = getPackPose(0);
    expect(start.yaw).toBeCloseTo(-25);
    expect(start.lid).toBe(0);
    expect(start.caption).toBe(1);
    const end = getPackPose(1);
    expect(end.lid).toBeCloseTo(105);
    expect(end.rise).toBeCloseTo(28);
    expect(end.camDist).toBeCloseTo(4.2);
    expect(end.caption).toBe(4);
  });

  it("clamps progress", () => {
    expect(getPackPose(-2).yaw).toBeCloseTo(getPackPose(0).yaw);
    expect(getPackPose(4).lid).toBeCloseTo(105);
  });

  it("never closes the lid as progress increases", () => {
    let previous = 0;
    for (let step = 0; step <= 20; step += 1) {
      const pose = getPackPose(step / 20);
      expect(pose.lid).toBeGreaterThanOrEqual(previous - 0.001);
      previous = pose.lid;
    }
  });

  it("holds the lid shut through the front-label range", () => {
    expect(getPackPose(0.2).lid).toBe(0);
    expect(getPackPose(0.5).lid).toBeGreaterThan(0);
    expect(getPackPose(0.5).lid).toBeLessThan(105);
  });
});
