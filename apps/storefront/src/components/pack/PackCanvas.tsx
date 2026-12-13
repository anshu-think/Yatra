"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { INK, PAPER, STICK } from "./pack.config";
import { getPackPose } from "./timeline";

function mulberry32(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Scene({ progress, lite }: { progress: number; lite: boolean }) {
  const { camera, invalidate } = useThree();
  const pose = getPackPose(progress);
  const sticks = useMemo(() => {
    const rand = mulberry32(2026);
    const count = lite ? 12 : 36;
    return Array.from({ length: count }, () => ({
      x: (rand() - 0.5) * 0.45,
      z: (rand() - 0.5) * 0.18,
      len: 1.55 + rand() * 0.1,
    }));
  }, [lite]);

  useEffect(() => {
    camera.position.set(0.2, 1.1, pose.camDist);
    camera.lookAt(0.2, 0.2, 0);
    invalidate();
  }, [camera, invalidate, pose.camDist, progress]);

  const yaw = (pose.yaw * Math.PI) / 180;
  const pitch = (pose.pitch * Math.PI) / 180;
  const lid = (pose.lid * Math.PI) / 180;
  const rise = pose.rise / 100;

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[-4, 6, 3]} intensity={1.15} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.2, -0.02, 0]}>
        <circleGeometry args={[1.1, lite ? 16 : 32]} />
        <meshBasicMaterial color={INK} transparent opacity={0.12} />
      </mesh>
      <group rotation={[pitch, yaw, 0]} position={[0.2, 0.15, 0]}>
        <mesh>
          <boxGeometry args={[2.2, 0.28, 0.48]} />
          <meshStandardMaterial color={PAPER} roughness={1} metalness={0} />
        </mesh>
        <group position={[0, 0.14, -0.24]} rotation={[lid, 0, 0]}>
          <mesh position={[0, 0.02, 0.24]}>
            <boxGeometry args={[2.16, 0.04, 0.46]} />
            <meshStandardMaterial color={PAPER} roughness={1} metalness={0} />
          </mesh>
        </group>
        {sticks.map((stick, index) => (
          <mesh
            key={index}
            position={[stick.x, 0.02 + rise, stick.z]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.012, 0.012, stick.len, lite ? 5 : 8]} />
            <meshStandardMaterial color={STICK} roughness={1} metalness={0} />
          </mesh>
        ))}
      </group>
    </>
  );
}

export default function PackCanvas({
  progress,
  lite,
}: {
  progress: number;
  lite: boolean;
}) {
  return (
    <Canvas
      className="pack-canvas"
      frameloop="demand"
      dpr={lite ? [1, 1.5] : [1, 2]}
      gl={{
        alpha: true,
        antialias: !lite,
        powerPreference: "high-performance",
      }}
      camera={{ fov: 28, position: [0.2, 1.1, 4.6], near: 0.1, far: 30 }}
      aria-hidden
    >
      <Scene progress={progress} lite={lite} />
    </Canvas>
  );
}
