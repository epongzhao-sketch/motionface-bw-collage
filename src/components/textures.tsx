import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/**
 * The reference clip is a black-and-white "flyer on a plaster wall" collage:
 * every scene is a physical object pasted onto the same textured wall, and the
 * camera behaves like a hand-held phone taking photos of it.
 *
 * All motion is derived from useCurrentFrame() only (no Math.random / Date) so
 * renders are deterministic. When a scene id + seed is given, per-pixel noise is
 * hashed from the seed instead of being sampled from randomness.
 */

// ---------------------------------------------------------------- deterministic noise

export const hash = (n: number) => {
  let x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  x -= Math.floor(x);
  return x;
};

const noise2d = (x: number, y: number) => {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash(xi + yi * 57.0);
  const b = hash(xi + 1 + yi * 57.0);
  const c = hash(xi + (yi + 1) * 57.0);
  const d = hash(xi + 1 + (yi + 1) * 57.0);
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
};

const fbm = (x: number, y: number) => {
  let value = 0;
  let amp = 0.5;
  let fx = x;
  let fy = y;
  for (let i = 0; i < 5; i++) {
    value += amp * noise2d(fx, fy);
    fx *= 2.02;
    fy *= 2.02;
    amp *= 0.5;
  }
  return value;
};

/** Grayscale plaster/stucco wall: coarse fbm + fine grit + subtle stains. */
export const Plaster: React.FC<{ scale?: number; tint?: number }> = ({
  scale = 1,
  tint = 1,
}) => {
  const { width, height } = useVideoConfig();
  const frame = useCurrentFrame();
  const step = 3;
  const cells: React.ReactNode[] = [];
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const n = fbm(x / 220, y / 220);
      const grit = hash(x * 3.3 + y * 7.7);
      const stain = fbm(x / 900 + 4.2, y / 900 + 1.3);
      const v = 0.9 + n * 0.14 - stain * 0.05 - grit * 0.05;
      const g = Math.max(0, Math.min(255, Math.round(v * 255 * tint)));
      cells.push(
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={step}
          height={step}
          fill={`rgb(${g},${g},${g})`}
        />
      );
    }
  }
  // a barely visible flashlight wobble so the wall never reads as a flat still
  const wobble = Math.sin(frame / 40) * 0.02;
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
        <g transform={`scale(${scale})`}>{cells}</g>
        <rect width={width} height={height} fill="white" opacity={0.08 + wobble} />
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- jigsaw geometry

/** s = size of one piece, returns a path for a piece with the jigsaw tabs. */
type Tab = 0 | 1;
export const piecePath = (s: number, tabs: { top?: Tab; right?: Tab; bottom?: Tab; left?: Tab }) => {
  const k = s * 0.19; // tab head radius
  const d = s * 0.42; // how far the tab bulges out
  const r = s * 0.06; // neck radius
  const tab = (len: number, dir: 1 | -1) => {
    const a = (len - 2 * k) / 2;
    const p = (x: number, y: number) => `${x.toFixed(2)} ${(dir * y).toFixed(2)}`;
    return [
      `l ${p(a, 0)}`,
      `c ${p(r, 0)} ${p(r * 0.9, 0)} ${p(r * 1.1, 0)}`,
      `c ${p(k * 0.35, 0)} ${p(k * 1.42, d * 0.45)} ${p(k * 1.42, d)}`,
      `c ${p(0, d * 0.55)} ${p(-k * 1.42, d)} ${p(-k * 1.42, d)}`,
      `c ${p(-k * 0.35, 0)} ${p(-r * 1.1, 0)} ${p(-r, 0)}`,
      `l ${p(a, 0)}`,
    ].join(" ");
  };
  const flat = (len: number) => `l ${len} 0`;
  return [
    "M 0 0",
    tabs.top ? tab(s, -1) : flat(s),
    tabs.right ? tab(s, 1) : flat(s),
    tabs.bottom ? tab(s, 1) : flat(s),
    tabs.left ? tab(s, -1) : flat(s),
    "Z",
  ].join(" ");
};
