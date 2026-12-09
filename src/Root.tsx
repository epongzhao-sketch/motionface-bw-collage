import React from "react";
import { AbsoluteFill, Composition, Sequence, interpolate, useCurrentFrame } from "remotion";
import {
  S1StopIntroducing,
  S2Tension,
  S3Curiosity,
  S4NotInformation,
  S5Question,
  S6Conflict,
  S7Storytelling,
} from "./scenes";

export const FPS = 30;
export const DURATION = 429; // 14.3s, matches the reference clip

/** Scene boundaries in seconds, read off the reference clip. */
const SCENES = [
  { from: 0.0, to: 1.7, C: S1StopIntroducing },
  { from: 1.7, to: 3.5, C: S1StopIntroducing },
  { from: 3.5, to: 8.0, C: S2Tension },
  { from: 8.0, to: 10.13, C: S3Curiosity },
  { from: 10.13, to: 11.3, C: S4NotInformation },
  { from: 11.3, to: 12.6, C: S5Question },
  { from: 12.6, to: 13.13, C: S6Conflict },
  { from: 13.13, to: 14.3, C: S7Storytelling },
];

/** Hand-held camera: tiny drift + flash flicker over the whole clip. */
const Camera: React.FC<React.PropsWithChildren> = ({ children }) => {
  const f = useCurrentFrame();
  const x = Math.sin(f / 37) * 5 + Math.sin(f / 11) * 1.6;
  const y = Math.cos(f / 43) * 6 + Math.cos(f / 13) * 1.4;
  const rot = Math.sin(f / 51) * 0.45;
  const flash = interpolate(f % 7, [0, 1, 6], [0.0, 0.035, 0.0]);
  return (
    <AbsoluteFill
      style={{
        transform: `translate(${x}px, ${y}px) rotate(${rot}deg) scale(1.02)`,
        filter: `contrast(1.04) grayscale(1)`,
      }}
    >
      {children}
      <AbsoluteFill style={{ background: "#fff", opacity: flash, mixBlendMode: "overlay" }} />
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0) 46%, rgba(0,0,0,0.22) 100%)",
        }}
      />
      {/* film grain, deterministic per pixel */}
      <AbsoluteFill style={{ opacity: 0.05, mixBlendMode: "multiply" }}>
        <svg width="100%" height="100%" viewBox="0 0 720 1280">
          {Array.from({ length: 1400 }).map((_, i) => {
            const px = (i * 97) % 720;
            const py = ((i * 173) % 1280) + ((f * 3) % 7);
            return <rect key={i} x={px} y={py} width={2} height={2} fill="#000" />;
          })}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const BwCollage: React.FC = () => (
  <AbsoluteFill style={{ background: "#dcdad3" }}>
    <Camera>
      {SCENES.map((s, i) => {
        const from = Math.round(s.from * FPS);
        const dur = Math.round((s.to - s.from) * FPS);
        return (
          <Sequence key={i} from={from} durationInFrames={dur} name={`scene-${i + 1}`}>
            <s.C dur={dur} />
          </Sequence>
        );
      })}
    </Camera>
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <Composition id="BwCollage" component={BwCollage} durationInFrames={DURATION} fps={FPS} width={720} height={1280} />
);
