import React from "react";
import { AbsoluteFill } from "remotion";
import { CAST, lookOf } from "../kit/Cast";
import { STAND, Stick, StickDefs } from "../kit/Stick";

/** One still with every character in cast.json, one per cell. studio/scripts/cast-sheet.mjs cuts it into portraits. */
export const CAST_COLS = 6;
export const CAST_CELL = { w: 400, h: 520 };
export const CAST_SIZE = { width: CAST_COLS * CAST_CELL.w, height: Math.ceil(CAST.length / CAST_COLS) * CAST_CELL.h };

export const CastSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#0f0c09" }}>
    <svg viewBox={`0 0 ${CAST_SIZE.width} ${CAST_SIZE.height}`} width="100%" height="100%">
      <StickDefs />
      <defs>
        <radialGradient id="csDark" cx="50%" cy="42%" r="70%"><stop offset="0" stopColor="#4a3a2a" /><stop offset="1" stopColor="#17120d" /></radialGradient>
        <linearGradient id="csBright" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#7fcdf0" /><stop offset="0.72" stopColor="#fdeec4" /><stop offset="0.72" stopColor="#d8b98a" /><stop offset="1" stopColor="#c9a877" /></linearGradient>
      </defs>
      {CAST.map((m, i) => {
        const x = (i % CAST_COLS) * CAST_CELL.w;
        const y = Math.floor(i / CAST_COLS) * CAST_CELL.h;
        const s = 0.64 * (m.scale ?? 1);
        return (
          <g key={m.id}>
            <rect x={x} y={y} width={CAST_CELL.w} height={CAST_CELL.h} fill={m.bright ? "url(#csBright)" : "url(#csDark)"} />
            {m.bright ? null : <rect x={x} y={y + CAST_CELL.h - 70} width={CAST_CELL.w} height={70} fill="#0e0b08" />}
            <ellipse cx={x + CAST_CELL.w / 2} cy={y + CAST_CELL.h - 52} rx={96 * (m.scale ?? 1)} ry={15} fill="#000" opacity={0.35} />
            <Stick x={x + CAST_CELL.w / 2} floor={y + CAST_CELL.h - 56} scale={s} look={lookOf(m.id)} pose={{ ...STAND, armF: [0.3, 0.4], armB: [-0.25, 0.3] }} lookAt={0.25} brows={0.55} />
          </g>
        );
      })}
    </svg>
  </AbsoluteFill>
);
