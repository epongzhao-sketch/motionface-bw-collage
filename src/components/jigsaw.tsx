/**
 * Jigsaw pieces via CSS clip-path polygons.
 * Not every edge is a curve (clip-path polygons cannot curve) but a 12-step
 * "bulb" polygon reads as a jigsaw tab at video scale and composites cleanly in
 * Chrome, which is what the Remotion renderer also uses.
 */
import React, { CSSProperties } from "react";

export type Edge = "flat" | "tab" | "blank";

const pct = (n: number) => `${n.toFixed(2)}%`;

/** Build a clip-path polygon for a square-ish piece. */
export const jigsaw = (top: Edge = "flat", right: Edge = "flat", bottom: Edge = "flat", left: Edge = "flat") => {
  const pts: [number, number][] = [];
  const push = (x: number, y: number) => pts.push([x, y]);

  const edge = (a: [number, number], b: [number, number], kind: Edge) => {
    push(a[0], a[1]);
    if (kind === "flat") {
      push(b[0], b[1]);
      return;
    }
    const dir = kind === "tab" ? 1 : -1;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy);
    const ux = dx / len;
    const uy = dy / len;
    // normal pointing outwards (clockwise walk)
    const nx = uy * dir;
    const ny = -ux * dir;
    // head/throat profile along the edge: [t along edge, offset along normal]
    const prof: [number, number][] = [
      [0.34, 0],
      [0.36, 0.05],
      [0.395, 0.095],
      [0.43, 0.10],
      [0.465, 0.06],
      [0.5, 0.055],
      [0.535, 0.06],
      [0.57, 0.10],
      [0.605, 0.095],
      [0.64, 0.05],
      [0.66, 0],
      [1.0, 0],
    ];
    for (const [t, o] of prof) {
      push(a[0] + ux * len * t + nx * len * o, a[1] + uy * len * t + ny * len * o);
    }
  };

  edge([0, 0], [1, 0], top);
  edge([1, 0], [1, 1], right);
  edge([1, 1], [0, 1], bottom);
  edge([0, 1], [0, 0], left);

  // normalise to 0..1 box then to %
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  return `polygon(${pts
    .map(([x, y]) => `${pct(((x - minX) / (maxX - minX)) * 100)} ${pct(((y - minY) / (maxY - minY)) * 100)}`)
    .join(", ")})`;
};

export const Piece: React.FC<
  React.PropsWithChildren<{
    w: number;
    h: number;
    edges?: [Edge, Edge, Edge, Edge];
    style?: CSSProperties;
    shadow?: boolean;
  }>
> = ({ children, w, h, edges = ["flat", "flat", "flat", "flat"], style, shadow = true }) => (
  <div style={{ width: w, height: h, position: "relative", filter: shadow ? "drop-shadow(0 14px 22px rgba(0,0,0,.30))" : undefined, ...style }}>
    <div
      style={{
        position: "absolute",
        inset: 0,
        clipPath: jigsaw(...edges),
        background: "#f7f5ef",
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  </div>
);
