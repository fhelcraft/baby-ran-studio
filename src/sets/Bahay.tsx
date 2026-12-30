import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, FONT } from "../kit/style";
import { PF, PinoyDefs } from "./Pinoy";

/**
 * A Pinoy sala by day-into-evening: wall with framed photos and the giant wooden spoon and fork,
 * a sofa in a plastic cover, the platera (glass display cabinet full of plates). Same flat ink style.
 * Anchors in BH. New file: nothing in Pinoy.tsx changes.
 */
export const BH = {
  floor: PF.floor,
  sofa: { x: 90, w: 560, seat: 1505, back: 1300 },
  platera: { x: 730, w: 290, top: 900 },
  tin: { x: 540, y: 1250 },
};

const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };
export const PLATE_COLORS = ["#e8892b", "#7ea43a", "#c9382f", "#6b3f8f", "#e9c43a"];

/** Flower / fruit-basket plate seen face on, drawn at the origin. */
export const Plato: React.FC<{ r?: number; i?: number; plastic?: boolean }> = ({ r = 46, i = 0, plastic = false }) => (
  <g>
    <circle r={r} fill={plastic ? PLATE_COLORS[i % PLATE_COLORS.length] : "#f4efe0"} {...ink} strokeWidth={Math.max(3, r * 0.08)} />
    {plastic ? (
      <circle r={r * 0.68} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={r * 0.1} />
    ) : (
      <g>
        <circle r={r * 0.7} fill="none" stroke="#2f6fb5" strokeWidth={r * 0.07} />
        {[0, 1, 2].map((k) => (
          <circle key={k} cx={(k - 1) * r * 0.3} cy={-r * 0.05 + (k % 2) * r * 0.14} r={r * 0.17} fill={PLATE_COLORS[(i + k) % PLATE_COLORS.length]} stroke={C.ink} strokeWidth={2} />
        ))}
        <path d={`M${-r * 0.45},${r * 0.2} q${r * 0.45},${r * 0.35} ${r * 0.9},0`} fill="none" stroke="#a9824a" strokeWidth={r * 0.1} strokeLinecap="round" />
      </g>
    )}
  </g>
);

/** Glass display cabinet (platera) full of pang-bisita plates. `glow` lights it from inside; `lock` shows a padlock. */
export const Platera: React.FC<{ glow?: number; lock?: boolean; shelves?: number }> = ({ glow = 0.4, lock = false, shelves = 3 }) => {
  const { x, w, top } = BH.platera;
  const bottom = BH.floor;
  const innerTop = top + 70;
  const innerH = bottom - 130 - innerTop;
  const shelfH = innerH / shelves;
  return (
    <g>
      <rect x={x - 14} y={top - 30} width={w + 28} height={36} rx={8} fill="#5a3b26" {...ink} />
      <rect x={x} y={top} width={w} height={bottom - top} fill="#4a3324" {...ink} />
      <rect x={x + 22} y={innerTop} width={w - 44} height={innerH} fill="#2a1a14" {...ink} />
      <rect x={x + 22} y={innerTop} width={w - 44} height={innerH} fill="url(#phWarm)" opacity={glow} />
      {Array.from({ length: shelves }).map((_, s) => {
        const y = innerTop + shelfH * (s + 1) - 10;
        return (
          <g key={s}>
            <rect x={x + 22} y={y} width={w - 44} height={12} fill="#6b4a33" {...ink} strokeWidth={3} />
            {[0, 1, 2].map((k) => (
              <g key={k} transform={`translate(${x + 60 + k * 85},${y - 48})`}>
                <Plato r={40} i={s * 3 + k} />
              </g>
            ))}
          </g>
        );
      })}
      {/* glass + frame */}
      <rect x={x + 22} y={innerTop} width={w - 44} height={innerH} fill="#bfe3ff" opacity={0.1} />
      <line x1={x + 40} y1={innerTop + 30} x2={x + 110} y2={innerTop + innerH - 40} stroke="#fff" strokeWidth={10} opacity={0.18} strokeLinecap="round" />
      <line x1={x + w / 2} y1={innerTop} x2={x + w / 2} y2={innerTop + innerH} stroke="#5a3b26" strokeWidth={8} />
      <rect x={x + 22} y={innerTop} width={w - 44} height={innerH} fill="none" {...ink} strokeWidth={6} />
      <circle cx={x + w / 2 - 18} cy={innerTop + innerH / 2} r={7} fill={C.amber} {...ink} strokeWidth={3} />
      <circle cx={x + w / 2 + 18} cy={innerTop + innerH / 2} r={7} fill={C.amber} {...ink} strokeWidth={3} />
      {/* lower drawers */}
      <rect x={x + 22} y={bottom - 115} width={w - 44} height={80} fill="#5a3b26" {...ink} />
      <rect x={x + w / 2 - 30} y={bottom - 80} width={60} height={10} rx={5} fill={C.amber} {...ink} strokeWidth={3} />
      {lock ? (
        <g transform={`translate(${x + w / 2},${innerTop + innerH / 2 + 60})`}>
          <path d="M-26,0 v-30 a26,26 0 0 1 52,0 v30" fill="none" stroke={C.steel} strokeWidth={12} />
          <rect x={-40} y={0} width={80} height={62} rx={10} fill={C.amber} {...ink} strokeWidth={5} />
          <circle cy={30} r={9} fill={C.ink} />
        </g>
      ) : null}
    </g>
  );
};

/** Sofa in a plastic cover. `glint` 0..1 moves a shine across it; `stretch` lifts the plastic where someone got stuck. */
export const PlasticSofa: React.FC<{ glint?: number; plastic?: boolean; stretch?: { x: number; h: number } }> = ({ glint = 0, plastic = true, stretch }) => {
  const { x, w, seat, back } = BH.sofa;
  const bottom = BH.floor;
  const fabric = "#7a3b47";
  return (
    <g>
      {/* legs */}
      {[x + 30, x + w - 50].map((lx) => (
        <rect key={lx} x={lx} y={bottom - 40} width={22} height={40} fill="#3a2418" {...ink} />
      ))}
      {/* back */}
      <rect x={x + 30} y={back} width={w - 60} height={seat - back + 20} rx={26} fill={fabric} {...ink} strokeWidth={6} />
      {Array.from({ length: 10 }).map((_, i) => (
        <circle key={i} cx={x + 80 + (i % 5) * 100} cy={back + 50 + Math.floor(i / 5) * 90} r={9} fill="#d99aa8" opacity={0.7} />
      ))}
      {/* seat cushions */}
      <rect x={x + 30} y={seat} width={w - 60} height={110} rx={20} fill="#8d4553" {...ink} strokeWidth={6} />
      <line x1={x + w / 2} y1={seat + 6} x2={x + w / 2} y2={seat + 100} stroke={C.ink} strokeWidth={4} />
      {/* armrests */}
      <rect x={x} y={seat - 90} width={70} height={seat - back + 200 - (seat - back)} rx={30} fill={fabric} {...ink} strokeWidth={6} />
      <rect x={x + w - 70} y={seat - 90} width={70} height={200} rx={30} fill={fabric} {...ink} strokeWidth={6} />
      {plastic ? (
        <g>
          <rect x={x - 4} y={back - 6} width={w + 8} height={bottom - 40 - back + 6} rx={30} fill="#dff3ff" opacity={0.2} />
          {/* wrinkles */}
          {[0.2, 0.45, 0.72].map((p) => (
            <path key={p} d={`M${x + w * p},${back + 20} q${20},${80} ${-10},${200} q${-15},${60} ${12},${110}`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.35} strokeLinecap="round" />
          ))}
          {/* moving shine */}
          <g opacity={0.65} transform={`translate(${-w + glint * (w + 500)},0)`}>
            <path d={`M${x + 40},${back} l140,0 l-120,${bottom - 40 - back} l-140,0Z`} fill="#fff" opacity={0.45} />
            <path d={`M${x + 210},${back} l50,0 l-120,${bottom - 40 - back} l-50,0Z`} fill="#fff" opacity={0.3} />
          </g>
          {stretch ? (
            <path d={`M${stretch.x - 120},${seat + 4} Q${stretch.x},${seat - stretch.h} ${stretch.x + 120},${seat + 4}`} fill="#dff3ff" opacity={0.55} stroke="#fff" strokeWidth={5} />
          ) : null}
        </g>
      ) : null}
    </g>
  );
};

/** The giant wooden spoon and fork on the wall. */
export const SpoonFork: React.FC<{ x: number; y: number; h?: number }> = ({ x, y, h = 300 }) => (
  <g>
    <g transform={`translate(${x - 50},${y}) rotate(-6)`}>
      <rect x={-9} y={h * 0.3} width={18} height={h * 0.7} rx={8} fill="#8a5a33" {...ink} />
      <ellipse cx={0} cy={h * 0.18} rx={36} ry={h * 0.2} fill="#a46d3f" {...ink} />
    </g>
    <g transform={`translate(${x + 50},${y}) rotate(6)`}>
      <rect x={-9} y={h * 0.3} width={18} height={h * 0.7} rx={8} fill="#8a5a33" {...ink} />
      <path d={`M-34,${h * 0.34} v-${h * 0.22} q0,-22 22,-22 h24 q22,0 22,22 v${h * 0.22}Z`} fill="#a46d3f" {...ink} />
      {[-18, -6, 6, 18].map((dx) => (
        <line key={dx} x1={dx} y1={h * 0.02} x2={dx} y2={-h * 0.08} stroke="#a46d3f" strokeWidth={9} strokeLinecap="round" />
      ))}
    </g>
  </g>
);

/** Framed photo on the wall. */
export const Frame: React.FC<{ x: number; y: number; w: number; h: number; fill?: string; seed?: string }> = ({ x, y, w, h, fill = "#9fb7c7", seed = "f" }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="#5a3b26" {...ink} />
    <rect x={x + 12} y={y + 12} width={w - 24} height={h - 24} fill={fill} {...ink} strokeWidth={3} />
    <circle cx={x + w / 2 + (random(`${seed}a`) - 0.5) * 20} cy={y + h * 0.5} r={Math.min(w, h) * 0.17} fill={C.skin} stroke={C.ink} strokeWidth={3} />
    <rect x={x + w / 2 - Math.min(w, h) * 0.26} y={y + h * 0.62} width={Math.min(w, h) * 0.52} height={h * 0.4} fill="#2f2f3a" stroke={C.ink} strokeWidth={3} />
  </g>
);

/** The sala. `wall` and `glow` tune the platera light; children draw in front of the furniture. */
export const SalaBahay: React.FC<{ sofa?: boolean; platera?: boolean; plateraGlow?: number; lock?: boolean; glint?: number; stretch?: { x: number; h: number }; children?: React.ReactNode }> = ({
  sofa = true, platera = true, plateraGlow = 0.4, lock = false, glint = 0, stretch, children,
}) => {
  const frame = useCurrentFrame();
  const floor = BH.floor;
  return (
    <g>
      <PinoyDefs />
      <rect width={1080} height={1920} fill="#3a4a3c" />
      {Array.from({ length: 7 }).map((_, i) => (
        <rect key={i} x={0} y={i * 160} width={1080} height={80} fill="#34443a" />
      ))}
      <rect x={0} y={floor - 180} width={1080} height={30} fill="#2a3a2e" {...ink} />
      {/* window with curtain, late afternoon */}
      <rect x={100} y={620} width={300} height={400} fill="#f0b86a" {...ink} strokeWidth={7} />
      <rect x={100} y={620} width={300} height={400} fill="url(#phWarm)" />
      <line x1={250} y1={620} x2={250} y2={1020} stroke="#4a3324" strokeWidth={12} />
      <line x1={100} y1={820} x2={400} y2={820} stroke="#4a3324" strokeWidth={12} />
      <path d={`M80,600 h340 v30 h-340Z`} fill="#5a3b26" {...ink} />
      <path d={`M90,630 q40,${200 + Math.sin(frame / 30) * 6} 10,400 h-30 v-400Z`} fill="#b84a3c" {...ink} />
      <path d={`M410,630 q-40,${200 + Math.sin(frame / 30 + 1) * 6} -10,400 h30 v-400Z`} fill="#b84a3c" {...ink} />
      {/* wall pieces */}
      <SpoonFork x={560} y={640} h={300} />
      <Frame x={690} y={660} w={130} h={160} seed="g1" />
      <Frame x={840} y={640} w={170} h={130} fill="#c7a86a" seed="g2" />
      {/* bulb */}
      <line x1={540} y1={0} x2={540} y2={300} stroke={C.ink} strokeWidth={5} />
      <circle cx={540} cy={320} r={24} fill="#fff1c4" {...ink} />
      <circle cx={540} cy={320} r={360} fill="url(#phWarm)" opacity={0.45} />
      {/* floor */}
      <rect x={0} y={floor - 150} width={1080} height={1920 - floor + 150} fill="#5c4630" />
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={i} x1={0} y1={floor - 110 + i * 80} x2={1080} y2={floor - 110 + i * 80} stroke="#3f2f1f" strokeWidth={4} />
      ))}
      <rect x={0} y={floor - 10} width={1080} height={1920 - floor + 10} fill="#4a3826" opacity={0.6} />
      {platera ? <Platera glow={plateraGlow} lock={lock} /> : null}
      {sofa ? <PlasticSofa glint={glint} stretch={stretch} /> : null}
      {children}
    </g>
  );
};

/** Blue butter-cookie tin, drawn at the origin, radius `r`. `open` 0..1 lifts the lid; `sewing` swaps the cookies for thread. */
export const CookieTin: React.FC<{ r?: number; open?: number; sewing?: boolean; showContents?: boolean }> = ({ r = 160, open = 0, sewing = false, showContents = true }) => {
  const blue = "#1f4f9c";
  const lidY = -open * r * 1.4;
  const lidRot = -open * 38;
  return (
    <g>
      {/* body */}
      <rect x={-r} y={-r * 0.25} width={r * 2} height={r * 0.6} fill={blue} {...ink} strokeWidth={6} />
      <ellipse cx={0} cy={r * 0.35} rx={r} ry={r * 0.32} fill="#173c78" {...ink} strokeWidth={6} />
      <ellipse cx={0} cy={-r * 0.25} rx={r} ry={r * 0.32} fill="#2a3340" {...ink} strokeWidth={6} />
      {showContents && open > 0.25 ? (
        <g opacity={Math.min(1, (open - 0.25) / 0.3)}>
          {sewing ? (
            <g>
              {[[-0.55, "#c9382f"], [-0.18, "#3ecf6e"], [0.2, "#e9c43a"], [0.58, "#28518b"]].map(([dx, col], i) => (
                <g key={i} transform={`translate(${Number(dx) * r},${-r * 0.3 + (i % 2) * 12})`}>
                  <rect x={-r * 0.12} y={-r * 0.2} width={r * 0.24} height={r * 0.34} rx={4} fill={String(col)} {...ink} strokeWidth={4} />
                  <rect x={-r * 0.16} y={-r * 0.24} width={r * 0.32} height={r * 0.08} rx={3} fill="#d9c9a0" {...ink} strokeWidth={3} />
                  <rect x={-r * 0.16} y={r * 0.08} width={r * 0.32} height={r * 0.08} rx={3} fill="#d9c9a0" {...ink} strokeWidth={3} />
                </g>
              ))}
              <circle cx={-r * 0.05} cy={-r * 0.42} r={r * 0.17} fill="#db483b" {...ink} strokeWidth={4} />
              {[-30, 10, 50].map((a) => (
                <line key={a} x1={-r * 0.05} y1={-r * 0.42} x2={-r * 0.05 + Math.cos((a * Math.PI) / 180) * r * 0.45} y2={-r * 0.42 - Math.sin((a * Math.PI) / 180) * r * 0.45} stroke={C.steel} strokeWidth={5} strokeLinecap="round" />
              ))}
              <path d={`M${-r * 0.9},${-r * 0.1} q${r * 0.4},${-r * 0.5} ${r * 0.9},${-r * 0.1} q${r * 0.3},${r * 0.3} ${r * 0.8},0`} fill="none" stroke="#e9c43a" strokeWidth={4} />
            </g>
          ) : (
            [[-0.55, 0], [-0.18, -8], [0.2, 4], [0.58, -4]].map(([dx, dy], i) => (
              <g key={i} transform={`translate(${Number(dx) * r},${-r * 0.3 + Number(dy)})`}>
                <circle r={r * 0.17} fill="#d9a65a" {...ink} strokeWidth={4} />
                <circle r={r * 0.1} fill="none" stroke="#a06a2c" strokeWidth={4} />
              </g>
            ))
          )}
        </g>
      ) : null}
      {/* lid */}
      <g transform={`translate(${open * r * 0.25},${-r * 0.25 + lidY}) rotate(${lidRot})`}>
        <rect x={-r - 6} y={-r * 0.12} width={r * 2 + 12} height={r * 0.16} fill={blue} {...ink} strokeWidth={6} />
        <ellipse cx={0} cy={-r * 0.1} rx={r + 6} ry={r * 0.34} fill={blue} {...ink} strokeWidth={6} />
        <ellipse cx={0} cy={-r * 0.1} rx={r * 0.78} ry={r * 0.26} fill="none" stroke="#f1d27a" strokeWidth={5} />
        {[[-0.4, -0.02], [0, -0.1], [0.4, -0.02], [-0.2, 0.08], [0.2, 0.08]].map(([dx, dy], i) => (
          <ellipse key={i} cx={Number(dx) * r} cy={-r * 0.1 + Number(dy) * r} rx={r * 0.11} ry={r * 0.045} fill="#d9a65a" stroke="#7a4a1a" strokeWidth={2} />
        ))}
        <text x={0} y={-r * 0.3} textAnchor="middle" fontFamily={FONT.mono} fontWeight={800} fontSize={r * 0.14} fill="#f1d27a" letterSpacing={2}>BUTTER COOKIES</text>
      </g>
    </g>
  );
};
