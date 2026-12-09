import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Piece, Edge } from "../components/jigsaw";
import { EngravedBrain, EngravedEye, HandHolding, MugshotPortrait, ArrowUp, Star4, PaperTile, Wall } from "../components/art";
import { piecePath } from "../components/textures";

/* ------------------------------------------------------------------ shared type */

const DISPLAY = '"Arial Black", "Helvetica Neue", Helvetica, Arial, sans-serif';
const SERIF = '"Times New Roman", Georgia, serif';
const MONO = '"Courier New", Courier, monospace';

const Ink: React.FC<React.PropsWithChildren<{ size: number; style?: React.CSSProperties }>> = ({
  children,
  size,
  style,
}) => (
  <div
    style={{
      fontFamily: DISPLAY,
      fontWeight: 900,
      fontSize: size,
      lineHeight: 0.92,
      letterSpacing: "-0.03em",
      color: "#101010",
      textTransform: "uppercase",
      ...style,
    }}
  >
    {children}
  </div>
);

/** Cut-out paper: the white tile that carries a fragment of the flyer. */
const Tile: React.FC<React.PropsWithChildren<{ x: number; y: number; w: number; h: number; rot?: number; z?: number }>> = ({
  children,
  x,
  y,
  w,
  h,
  rot = 0,
  z = 1,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
      height: h,
      transform: `rotate(${rot}deg)`,
      zIndex: z,
      filter: "drop-shadow(0 16px 26px rgba(0,0,0,.26))",
    }}
  >
    <PaperTile style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>{children}</PaperTile>
  </div>
);

/* ------------------------------------------------------------------ scenes */

/** 01 · STOP introducing yourself — four pieces shoved together around the logo. */
export const S1StopIntroducing: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 14, mass: 0.7 } });
  const settle = interpolate(frame, [dur * 0.62, dur * 0.8], [0, 1], { extrapolateRight: "clamp" });
  const gap = interpolate(p, [0, 1], [72, 8]) * (1 - settle * 0.55);
  const quad = [
    { dx: -1, dy: -1 },
    { dx: 1, dy: -1 },
    { dx: -1, dy: 1 },
    { dx: 1, dy: 1 },
  ];
  const S = 230;
  const edges: Record<string, [Edge, Edge, Edge, Edge]> = {
    "-1,-1": ["flat", "tab", "blank", "blank"],
    "1,-1": ["flat", "flat", "blank", "tab"],
    "-1,1": ["blank", "tab", "flat", "blank"],
    "1,1": ["blank", "flat", "flat", "tab"],
  };
  return (
    <Wall>
      <div style={{ position: "absolute", left: 0, right: 0, top: 96, textAlign: "center" }}>
        <div style={{ fontFamily: MONO, fontSize: 30, letterSpacing: "0.5em", color: "#111" }}>STOP</div>
        <Ink size={84} style={{ marginTop: 8 }}>introducing</Ink>
        <Ink size={84} style={{ marginTop: 4 }}>yourself</Ink>
      </div>
      <div style={{ position: "absolute", left: 360, top: 640 }}>
        {quad.map((q, i) => {
          const local = spring({ frame: frame - i * 3, fps, config: { damping: 13 } });
          const key = `${q.dx},${q.dy}`;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: q.dx < 0 ? -S : 0,
                top: q.dy < 0 ? -S : 0,
                transform: `translate(${q.dx * gap * local}px, ${q.dy * gap * local}px) rotate(${q.dx * q.dy * -1.5 * (1 - settle)}deg)`,
                filter: "drop-shadow(0 14px 22px rgba(0,0,0,.30))",
              }}
            >
              <Piece w={S} h={S} edges={edges[key]}>
                <svg width={S} height={S} viewBox="0 0 100 100" style={{ position: "absolute", inset: 0 }}>
                  <g fill="#111">
                    <path d={RVCORNER[key]} />
                  </g>
                </svg>
              </Piece>
            </div>
          );
        })}
      </div>
    </Wall>
  );
};

const RVCORNER: Record<string, string> = {
  "-1,-1": "M 30 92 C 24 64, 28 40, 46 28 C 58 22, 66 26, 62 32 C 54 40, 50 56, 52 92 Z",
  "1,-1": "M 96 60 L 60 100 L 68 60 Z",
  "-1,1": "M 30 20 L 20 70 L 40 100 L 50 100 L 44 20 Z",
  "1,1": "M 96 28 L 60 100 L 100 100 L 100 28 Z",
};

/** 02 · START INTRODUCING the tension — logo pieces fly to the corners, brain drops in. */
export const S2Tension: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const S = 190;
  const corners = [
    { x: 18, y: 470 },
    { x: 512, y: 470 },
    { x: 18, y: 680 },
    { x: 512, y: 690 },
  ];
  const brainIn = spring({ frame: frame - 8, fps, config: { damping: 16, mass: 0.9 } });
  const lineGrow = interpolate(frame, [dur * 0.25, dur * 0.8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sweep = interpolate(frame, [0, dur], [-1, 1]);
  return (
    <Wall>
      <AbsoluteFill style={{ transform: `rotate(${sweep * 0.6}deg) scale(1.03)` }}>
        <div style={{ position: "absolute", left: 56, top: 90 }}>
          <div style={{ fontFamily: MONO, fontSize: 30, letterSpacing: "0.46em" }}>START</div>
          <Ink size={72} style={{ marginTop: 8, letterSpacing: '-0.045em' }}>INTRODUCING</Ink>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 66, color: "#111", marginTop: 2 }}>
            the <em>tension</em>
          </div>
        </div>
        <svg width={720} height={1280} style={{ position: "absolute", inset: 0 }}>
          <g stroke="rgba(0,0,0,.30)" strokeWidth={1.6}>
            <line x1={360 - 420 * lineGrow} y1={640} x2={360 + 420 * lineGrow} y2={640} />
            <line x1={360} y1={640 - 420 * lineGrow} x2={360} y2={640 + 420 * lineGrow} />
            <line x1={360 - 300 * lineGrow} y1={640 - 300 * lineGrow} x2={360 + 300 * lineGrow} y2={640 + 300 * lineGrow} />
            <line x1={360 + 300 * lineGrow} y1={640 - 300 * lineGrow} x2={360 - 300 * lineGrow} y2={640 + 300 * lineGrow} />
          </g>
        </svg>
        {corners.map((c, i) => (
          <div key={i} style={{ position: "absolute", left: c.x, top: c.y, filter: "drop-shadow(0 14px 22px rgba(0,0,0,.28))" }}>
            <Piece w={190} h={190} edges={i % 2 ? ["tab", "flat", "blank", "blank"] : ["tab", "blank", "blank", "flat"]}>
              <svg width={190} height={190} viewBox="0 0 100 100">
                <path d="M 14 50 C 10 30, 30 20, 72 24 L 68 34 C 40 30, 24 36, 20 54 Z" fill="#111" />
              </svg>
            </Piece>
          </div>
        ))}
        <div
          style={{
            position: "absolute",
            left: 360 - 150,
            top: 640 - 120,
            transform: `translateY(${(1 - brainIn) * -260}px) scale(${0.9 + brainIn * 0.1})`,
            opacity: brainIn,
          }}
        >
          <EngravedBrain size={300} />
        </div>
      </AbsoluteFill>
    </Wall>
  );
};

/** 03 · viewers STAY FOR CURIOSITY — eye slides along a vertical rail. */
export const S3Curiosity: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const y = interpolate(frame, [0, dur], [760, 620], { extrapolateRight: "clamp" });
  const textIn = interpolate(frame, [4, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const struck = interpolate(frame, [dur * 0.55, dur * 0.72], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Wall>
      <div style={{ position: "absolute", left: 356, top: 0, width: 8, height: 1280, background: "linear-gradient(180deg,rgba(0,0,0,.10),rgba(0,0,0,.05))" }} />
      <div style={{ position: "absolute", left: 52, top: 140, opacity: textIn, transform: `translateX(${(1 - textIn) * -30}px)` }}>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 92, color: "#111", lineHeight: 1 }}>viewers</div>
        <div style={{ fontFamily: MONO, fontSize: 26, letterSpacing: "0.42em", marginTop: 16, color: "#111" }}>STAY FOR</div>
        <div style={{ position: "relative", display: "inline-block" }}>
          <Ink size={104} style={{ marginTop: 10 }}>CURIOSITY</Ink>
          <div style={{ position: "absolute", left: -10, top: "58%", height: 8, background: "#111", width: `${struck * 118}%` }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 360 - 175, top: y - 175, opacity: interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" }) }}>
        <EngravedEye size={350} />
      </div>
    </Wall>
  );
};

/** 04 · NOT INFORMATION — a serif NOT smashes over the small caps, eye pushed aside. */
export const S4NotInformation: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const notIn = spring({ frame, fps, config: { damping: 11 } });
  const shift = interpolate(frame, [0, dur], [0, -46], { extrapolateRight: "clamp" });
  const capIn = interpolate(frame, [18, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Wall>
      <div
        style={{
          position: "absolute",
          left: 24 + shift,
          top: 250,
          fontFamily: SERIF,
          fontWeight: 700,
          fontSize: 250,
          lineHeight: 0.8,
          color: "#111",
          transform: `scale(${0.8 + notIn * 0.2})`,
          transformOrigin: "left top",
          opacity: notIn,
        }}
      >
        NOT
      </div>
      <div style={{ position: "absolute", left: 120 + shift, top: 470, opacity: capIn }}>
        <Ink size={44}>INFOR</Ink>
        <Ink size={44}>MATION</Ink>
      </div>
      <div style={{ position: "absolute", left: 470, top: 700 }}>
        <EngravedEye size={220} />
      </div>
      <div style={{ position: "absolute", left: 40, top: 900, fontFamily: SERIF, fontSize: 54, color: "#111" }}>
        viewers
      </div>
    </Wall>
  );
};

/** 05 · Start with a question */
export const S5Question: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drop = spring({ frame: frame - 26, fps, config: { damping: 12 } });
  const txt = interpolate(frame, [dur * 0.5, dur * 0.7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const S = 96;
  return (
    <Wall>
      <div style={{ position: "absolute", left: 360 - 210, top: 250, width: 420, height: 520 }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <Piece w={420} h={520} edges={["flat", "tab", "flat", "tab"]}>
            <MugshotPortrait w={420} h={520} />
          </Piece>
        </div>
        <div style={{ position: "absolute", right: -10, top: 40 - drop * 60, transform: `rotate(${(1 - drop) * 14}deg)` }}>
          <Piece w={S} h={S} edges={["flat", "blank", "tab", "blank"]} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 84, top: 830, opacity: txt }}>
        <div style={{ fontFamily: SERIF, fontSize: 62, color: "#111" }}>Start with a</div>
        <Ink size={112} style={{ marginTop: 6 }}>question</Ink>
      </div>
    </Wall>
  );
};

/** 06 · CONFLICT → UNEXPECTED → UNEXPECTED LINE (the title grows word by word) */
export const S6Conflict: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t2 = interpolate(frame, [dur * 0.3, dur * 0.45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const t3 = interpolate(frame, [dur * 0.62, dur * 0.78], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const drag = spring({ frame: frame - 10, fps, config: { damping: 18 } });
  return (
    <Wall>
      <div style={{ position: "absolute", left: 40, top: 520, zIndex: 3 }}>
        <Ink size={82}>CONFLICT</Ink>
        <Ink size={82} style={{ opacity: t2, transform: `translateX(${(1 - t2) * -40}px)` }}>UNEXPECTED</Ink>
        <Ink size={82} style={{ opacity: t3, transform: `translateX(${(1 - t3) * -40}px)` }}>LINE</Ink>
      </div>
      <div style={{ position: "absolute", right: -40, top: 300, transform: `translate(${(1 - drag) * 220}px, ${(1 - drag) * -60}px) rotate(${interpolate(frame, [0, dur], [-4, 2])}deg)` }}>
        <Piece w={520} h={640} edges={["tab", "tab", "tab", "tab"]}>
          <MugshotPortrait w={520} h={640} />
        </Piece>
      </div>
    </Wall>
  );
};

/** 07 · Then explain — three arrows rise, hand crushes the idea, STORYTELLING lands. */
export const S7Storytelling: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const arrows = [0, 1, 2].map((i) => spring({ frame: frame - i * 5, fps, config: { damping: 12 } }));
  const crush = spring({ frame: frame - dur * 0.42, fps, config: { damping: 9 } });
  const story = interpolate(frame, [dur * 0.62, dur * 0.8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const release = interpolate(frame, [dur * 0.70, dur * 0.86], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Wall>
      <div style={{ position: "absolute", left: 96, top: 150, display: "flex", gap: 26 }}>
        {arrows.map((a, i) => (
          <div key={i} style={{ transform: `translateY(${(1 - a) * 120}px) rotate(${[-28, -12, 6][i]}deg)`, opacity: a }}>
            <ArrowUp size={110} />
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 360 - 190, top: 560, opacity: crush, transform: `scale(${0.9 + crush * 0.1})` }}>
        <HandHolding size={380} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", opacity: story, transform: `translateY(${(1 - story) * 40}px)` }}>
        <Ink size={92} style={{ fontStyle: "italic", letterSpacing: "-0.02em" }}>STORYTELLING</Ink>
        <div style={{ display: "inline-flex", marginTop: 26, border: "3px solid #111", borderRadius: 16, overflow: "hidden", background: "#eee" }}>
          <div style={{ width: 150, height: 74, background: "#111" }} />
          <div style={{ width: 96, height: 74, background: "#f7f5ef", borderLeft: "3px solid #111" }} />
          <div style={{ width: 150, height: 74, background: "#111", borderLeft: "3px solid #111" }} />
        </div>
        <div style={{ fontFamily: MONO, fontSize: 30, letterSpacing: "0.4em", marginTop: 22, opacity: release }}>
          TENSION → RELEASE
        </div>
      </div>
      <div style={{ position: "absolute", right: -120, bottom: -110, transform: `rotate(${release * 18}deg)`, opacity: 0.9 }}>
        <Star4 size={420} />
      </div>
    </Wall>
  );
};
