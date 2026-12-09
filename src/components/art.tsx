import React from "react";
import { AbsoluteFill } from "remotion";
import { Plaster, hash } from "./textures";

const CANVAS_W = 720;
const CANVAS_H = 1280;

/* ------------------------------------------------------------------ engraved art
 * The reference uses vintage engraving props (a brain, a glass eyeball, a portrait).
 * Everything here is drawn as vector line art so the project carries no binary
 * assets and stays CC0-clean.
 */

export const EngravedBrain: React.FC<{ size?: number; flip?: number }> = ({
  size = 300,
  flip = 0,
}) => {
  const hatch = [];
  for (let i = -14; i < 14; i++) {
    hatch.push(
      <line
        key={`h${i}`}
        x1={-140 + i * 9}
        y1={-120}
        x2={-140 + i * 9 + 160}
        y2={120}
        stroke="#111"
        strokeWidth={0.8}
        opacity={0.45}
      />
    );
  }
  const gyri = [];
  for (let i = 0; i < 9; i++) {
    const y = -95 + i * 22;
    gyri.push(
      <path
        key={`g${i}`}
        d={`M -125 ${y} c 30 ${i % 2 ? -16 : 16} 60 ${i % 2 ? 14 : -14} 95 2 c 30 8 60 -6 95 -2`}
        fill="none"
        stroke="#111"
        strokeWidth={5}
        strokeLinecap="round"
      />
    );
  }
  return (
    <svg width={size} height={size * 0.78} viewBox="-160 -130 320 250">
      <g transform={`scale(${flip ? -1 : 1} 1)`}>
        <ellipse cx={0} cy={-6} rx={148} ry={108} fill="#f7f5f0" stroke="#111" strokeWidth={5} />
        {hatch}
        {gyri}
        <path d="M -110 70 c 40 26 130 30 200 4" fill="none" stroke="#111" strokeWidth={5} />
        <path d="M 100 40 c 26 -4 34 14 22 26 c -10 10 -28 4 -26 -10" fill="none" stroke="#111" strokeWidth={4} />
      </g>
    </svg>
  );
};

export const EngravedEye: React.FC<{ size?: number }> = ({ size = 340 }) => {
  const spokes = [];
  for (let i = 0; i < 44; i++) {
    const a = (i / 44) * Math.PI * 2;
    spokes.push(
      <line
        key={i}
        x1={Math.cos(a) * 46}
        y1={Math.sin(a) * 46}
        x2={Math.cos(a) * 86}
        y2={Math.sin(a) * 86}
        stroke="#0d0d0d"
        strokeWidth={2.4}
      />
    );
  }
  return (
    <svg width={size} height={size} viewBox="-150 -150 300 300">
      <circle cx={0} cy={0} r={142} fill="#f2f0ea" stroke="#111" strokeWidth={5} />
      <circle cx={0} cy={0} r={112} fill="none" stroke="#111" strokeWidth={1.6} opacity={0.5} />
      <circle cx={0} cy={0} r={96} fill="#d9d7d0" stroke="#111" strokeWidth={3} />
      {spokes}
      <circle cx={0} cy={0} r={60} fill="#1a1a1a" />
      <circle cx={0} cy={0} r={44} fill="#000" />
      <circle cx={-24} cy={-26} r={16} fill="#fff" opacity={0.92} />
      <ellipse cx={-58} cy={52} rx={40} ry={14} fill="#fff" opacity={0.35} />
      <circle cx={0} cy={0} r={142} fill="url(#gloss)" />
      <defs>
        <radialGradient id="gloss" cx="30%" cy="22%" r="80%">
          <stop offset="0%" stopColor="#fff" stopOpacity={0.55} />
          <stop offset="45%" stopColor="#fff" stopOpacity={0.05} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.12} />
        </radialGradient>
      </defs>
    </svg>
  );
};

export const MugshotPortrait: React.FC<{ w?: number; h?: number }> = ({ w = 420, h = 520 }) => {
  const dots = [];
  for (let y = 0; y < h; y += 7) {
    for (let x = 0; x < w; x += 7) {
      const cx = w / 2;
      const d = Math.hypot((x - cx) / (w * 0.42), (y - h * 0.34) / (h * 0.26));
      const inFace = d < 1;
      const inBody = y > h * 0.58;
      const shade = inFace ? 0.75 - d * 0.25 : inBody ? 0.25 : 0.94;
      const ink = (y / h) * 0.15 + (x / w) * 0.06;
      const v = Math.max(0, Math.min(1, shade - ink + (hash(x + y * 13) - 0.5) * 0.12));
      const g = Math.round(v * 255);
      dots.push(<rect key={`${x}-${y}`} x={x} y={y} width={5} height={5} fill={`rgb(${g},${g},${g})`} />);
    }
  }
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <rect width={w} height={h} fill="#eeece6" />
      {dots}
      {/* glasses + suit outline */}
      <g stroke="#111" strokeWidth={4} fill="none">
        <circle cx={w * 0.39} cy={h * 0.33} r={26} />
        <circle cx={w * 0.61} cy={h * 0.33} r={26} />
        <line x1={w * 0.39 + 26} y1={h * 0.33} x2={w * 0.61 - 26} y2={h * 0.33} />
        <path d={`M ${w * 0.42} ${h * 0.44} q ${w * 0.08} 18 ${w * 0.16} 0`} />
        <path d={`M ${w * 0.12} ${h} L ${w * 0.34} ${h * 0.62} L ${w * 0.5} ${h * 0.72} L ${w * 0.66} ${h * 0.62} L ${w * 0.88} ${h}`} />
        <path d={`M ${w * 0.44} ${h * 0.68} L ${w * 0.5} ${h * 0.9} L ${w * 0.56} ${h * 0.68}`} strokeWidth={6} />
      </g>
    </svg>
  );
};

export const HandHolding: React.FC<{ size?: number }> = ({ size = 420 }) => (
  <svg width={size} height={size} viewBox="0 0 420 420">
    <g stroke="#111" strokeWidth={6} fill="#efede7" strokeLinejoin="round">
      <path d="M 150 380 L 150 240 q 0 -30 28 -30 q 26 0 26 28 l 0 -96 q 0 -26 24 -26 q 24 0 24 26 l 0 78" />
      <path d="M 252 220 q 4 -30 30 -30 q 26 0 26 30 l 0 60 q 0 100 -80 100 l -60 0" />
      <path d="M 200 240 q 22 -10 44 0" />
    </g>
    <g transform="translate(200 150)">
      <path
        d="M -46 -30 l 30 -22 l 34 14 l 30 -16 l 28 26 l -12 34 l 10 30 l -34 22 l -30 -12 l -30 16 l -24 -30 Z"
        fill="#151515"
        stroke="#000"
        strokeWidth={3}
      />
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={i} x1={-60 + i * 12} y1={-30} x2={-50 + i * 12} y2={40} stroke="#3a3a3a" strokeWidth={2} />
      ))}
    </g>
  </svg>
);

export const ArrowUp: React.FC<{ size?: number }> = ({ size = 120 }) => (
  <svg width={size} height={size} viewBox="0 0 120 120">
    <path d="M 20 100 L 86 34" stroke="#111" strokeWidth={12} strokeLinecap="square" />
    <path d="M 60 22 L 96 22 L 96 58" fill="none" stroke="#111" strokeWidth={12} />
  </svg>
);

export const Star4: React.FC<{ size?: number }> = ({ size = 400 }) => (
  <svg width={size} height={size} viewBox="0 0 400 400">
    <path d="M 200 0 C 220 130 270 180 400 200 C 270 220 220 270 200 400 C 180 270 130 220 0 200 C 130 180 180 130 200 0 Z" fill="#111" />
  </svg>
);

/* ------------------------------------------------------------------ paper tile */

export const PaperTile: React.FC<React.PropsWithChildren<{ style?: React.CSSProperties }>> = ({
  children,
  style,
}) => (
  <div
    style={{
      background: "linear-gradient(160deg,#fbfaf6,#eceae3)",
      boxShadow: "0 18px 34px rgba(0,0,0,.28), 0 2px 0 rgba(255,255,255,.8) inset",
      border: "1px solid rgba(0,0,0,.10)",
      ...style,
    }}
  >
    {children}
  </div>
);

export const Wall: React.FC<React.PropsWithChildren<{ tint?: number }>> = ({ tint, children }) => (
  <AbsoluteFill style={{ background: "#dcdad3" }}>
    <Plaster tint={tint} />
    {children}
  </AbsoluteFill>
);
