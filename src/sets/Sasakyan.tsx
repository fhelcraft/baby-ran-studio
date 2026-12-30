import React from "react";
import { random, useCurrentFrame } from "remotion";
import { type Look, type Pose, STAND, Stick } from "../kit/Stick";
import { C, FONT } from "../kit/style";

/** Scooters, a car, riders, and two sets (talyer, night road) for motor stories. Same flat ink style. */
const ink = { stroke: C.ink, strokeWidth: 4.5, strokeLinejoin: "round" as const };

/** Anchors in scooter-local px (origin = ground, midway between the wheels, facing +x). */
export const BIKE = { handle: [96, -300] as [number, number], seat: [-72, -214] as [number, number], foot: [52, -104] as [number, number] };

export interface Mods {
  pipe?: boolean; // loud chrome pipe
  rims?: boolean; // gold racing rims
  decals?: boolean; // side stripes + number
  cvt?: boolean; // red CVT cover
  horn?: boolean; // twin trumpet horns
  wing?: boolean; // the "halimaw" wing
  glow?: boolean; // underglow
}

const Wheel: React.FC<{ x: number; r?: number; spin?: number; rim?: string }> = ({ x, r = 62, spin = 0, rim = "#8f969b" }) => (
  <g transform={`translate(${x},${-r})`}>
    <circle r={r} fill="#17130f" stroke={C.ink} strokeWidth={6} />
    <circle r={r * 0.6} fill={rim} stroke={C.ink} strokeWidth={4} />
    <g transform={`rotate(${spin})`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={0} y1={0} x2={Math.cos((i / 5) * Math.PI * 2) * r * 0.56} y2={Math.sin((i / 5) * Math.PI * 2) * r * 0.56} stroke={C.ink} strokeWidth={6} />
      ))}
    </g>
    <circle r={r * 0.16} fill={C.ink} />
  </g>
);

/**
 * Scooter drawn at the origin, facing +x. `maxi` = the bigger maxi-scooter body (windshield, longer, wider).
 * `spin` = wheel rotation in degrees, `mods` = Jomar's upgrades, `light` = headlight beam strength 0..1.
 */
export const Scooter: React.FC<{ color: string; maxi?: boolean; mods?: Mods; spin?: number; light?: number; shake?: number }> = ({ color, maxi, mods = {}, spin = 0, light = 0, shake = 0 }) => {
  const frame = useCurrentFrame();
  const dy = shake ? Math.sin(frame * 2.3) * shake : 0;
  const rim = mods.rims ? "#e2a748" : "#8f969b";
  const back = maxi ? -178 : -150;
  const front = maxi ? 196 : 165;
  return (
    <g>
      {mods.glow ? <ellipse cx={10} cy={-4} rx={250} ry={26} fill="#7fd6ff" opacity={0.35 + 0.2 * Math.sin(frame / 4)} /> : null}
      {light > 0 ? <polygon points={`${front + 6},-250 ${front + 620},-330 ${front + 620},-40 ${front + 6},-220`} fill="#fff1c4" opacity={0.2 * light} /> : null}
      <Wheel x={back} spin={spin} rim={rim} r={maxi ? 66 : 62} />
      <Wheel x={front} spin={spin} rim={rim} r={maxi ? 66 : 62} />
      <g transform={`translate(0,${dy})`}>
        {/* fork */}
        <line x1={front - 28} y1={-160} x2={front} y2={-62} stroke={C.ink} strokeWidth={16} strokeLinecap="round" />
        <line x1={front - 28} y1={-160} x2={front} y2={-62} stroke={C.steel} strokeWidth={7} strokeLinecap="round" />
        {/* exhaust */}
        {mods.pipe ? (
          <g>
            <path d={`M-70,-92 L${back - 20},-118 L${back - 130},-176 L${back - 138},-128 L${back - 24},-78 L-70,-66Z`} fill="#c9ced3" {...ink} />
            <ellipse cx={back - 134} cy={-152} rx={12} ry={26} fill="#1a1412" {...ink} strokeWidth={3.5} />
            <line x1={back - 30} y1={-104} x2={back - 110} y2={-146} stroke="#fff" strokeWidth={5} opacity={0.55} strokeLinecap="round" />
          </g>
        ) : (
          <rect x={back - 62} y={-104} width={150} height={30} rx={13} fill="#5c6166" {...ink} />
        )}
        {/* body */}
        <path
          d={maxi
            ? `M-262,-150 L-240,-218 L-70,-226 L8,-186 L22,-116 L112,-104 L132,-262 L176,-276 L206,-170 L168,-96 L-100,-78 L-196,-112Z`
            : `M-226,-150 L-206,-202 L-62,-206 L8,-176 L20,-110 L96,-100 L120,-256 L150,-264 L162,-150 L130,-94 L-90,-80 L-170,-110Z`}
          fill={color} {...ink} strokeWidth={6}
        />
        {mods.cvt ? <path d={`M${back - 34},-122 L-40,-124 L-26,-74 L${back - 20},-70Z`} fill={C.alertRed} {...ink} /> : <path d={`M${back - 30},-118 L-44,-120 L-32,-80 L${back - 18},-76Z`} fill="#2a2a2a" {...ink} />}
        {mods.decals ? (
          <g>
            <path d="M-196,-176 L-20,-168 L-28,-150 L-190,-156Z" fill={C.capYellow} stroke={C.ink} strokeWidth={3} />
            <circle cx={136} cy={-180} r={26} fill="#fff1c4" stroke={C.ink} strokeWidth={4} />
            <text x={136} y={-166} textAnchor="middle" fontFamily={FONT.title} fontSize={40} fill={C.ink}>1</text>
          </g>
        ) : null}
        {/* seat */}
        <rect x={maxi ? -236 : -200} y={maxi ? -244 : -222} width={maxi ? 250 : 206} height={30} rx={14} fill="#1c1c1c" {...ink} />
        {maxi ? <path d="M-236,-244 L-250,-290 L-216,-292 L-200,-244Z" fill="#1c1c1c" {...ink} /> : null}
        {/* windshield */}
        {maxi ? <path d="M140,-270 L118,-372 L158,-380 L190,-278Z" fill="#7fd6ff" opacity={0.55} {...ink} /> : null}
        {/* headlight + bar */}
        <ellipse cx={maxi ? 190 : 156} cy={maxi ? -236 : -232} rx={16} ry={24} fill={light > 0 ? "#fffbe8" : "#d8d3bd"} {...ink} />
        <line x1={maxi ? 140 : 124} y1={-262} x2={BIKE.handle[0]} y2={BIKE.handle[1]} stroke={C.ink} strokeWidth={15} strokeLinecap="round" />
        <circle cx={BIKE.handle[0]} cy={BIKE.handle[1]} r={13} fill="#1c1c1c" {...ink} strokeWidth={3.5} />
        <line x1={BIKE.handle[0] + 8} y1={BIKE.handle[1] - 4} x2={BIKE.handle[0] + 2} y2={BIKE.handle[1] - 58} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
        <ellipse cx={BIKE.handle[0]} cy={BIKE.handle[1] - 68} rx={24} ry={15} fill="#c9ced3" {...ink} strokeWidth={3.5} />
        {mods.horn ? (
          <g>
            {[0, 1].map((i) => (
              <path key={i} d={`M150,${-196 + i * 34} L214,${-216 + i * 34} L214,${-176 + i * 34}Z`} fill={C.capYellow} {...ink} strokeWidth={3.5} />
            ))}
          </g>
        ) : null}
        {mods.wing ? (
          <g>
            <line x1={-200} y1={-204} x2={-216} y2={-300} stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
            <path d="M-300,-316 L-150,-306 L-158,-282 L-296,-286Z" fill="#1c1c1c" {...ink} />
            <path d="M-300,-316 L-314,-352 L-290,-352 L-284,-316Z" fill={C.alertRed} {...ink} strokeWidth={3.5} />
          </g>
        ) : null}
      </g>
    </g>
  );
};

/**
 * A stick figure sitting on a scooter. (x, floor) = the ground point between the wheels; facing -1 mirrors both.
 * `drop` 0..1 lifts the hands off the bars (0 = riding).
 */
export const Rider: React.FC<{
  x: number; floor: number; scale?: number; facing?: 1 | -1; look: Look; color: string; maxi?: boolean; mods?: Mods; spin?: number; light?: number; shake?: number;
  brows?: number; pout?: number; lookAt?: number; pose?: Partial<Pose>; armUp?: number; bike?: boolean;
}> = ({ x, floor, scale = 1, facing = 1, look, color, maxi, mods, spin, light, shake, brows, pout, lookAt = 0.8, pose, armUp = 0, bike = true }) => {
  const seatY = maxi ? BIKE.seat[1] - 22 : BIKE.seat[1];
  const seatX = maxi ? BIKE.seat[0] - 22 : BIKE.seat[0];
  return (
    <g transform={`translate(${x},${floor}) scale(${facing * scale},${scale})`}>
      {bike ? <Scooter color={color} maxi={maxi} mods={mods} spin={spin} light={light} shake={shake} /> : null}
      <Stick
        x={0} floor={0} hip={[seatX, seatY - 14]} look={look} lookAt={lookAt} brows={brows} pout={pout}
        pose={{ ...STAND, lean: 0.2, armF: [2.9, 0.1], ...pose }}
        reach={{ footF: [BIKE.foot[0], BIKE.foot[1]], footB: [BIKE.foot[0] - 22, BIKE.foot[1]], handB: [BIKE.handle[0] - 4, BIKE.handle[1] + 4], ...(armUp > 0.5 ? {} : { handF: BIKE.handle }) }}
      />
    </g>
  );
};

/**
 * Sedan at the origin facing +x; facing -1 mirrors it. The driver is a stick figure seen through the front window,
 * elbow out. `light` = headlight beam 0..1, `spin` = wheel rotation.
 */
export const Kotse: React.FC<{ x: number; floor: number; scale?: number; facing?: 1 | -1; color?: string; driver?: Look; spin?: number; light?: number; brows?: number; cold?: boolean }> = ({
  x, floor, scale = 1, facing = 1, color = "#c9ced3", driver, spin = 0, light = 1, brows, cold,
}) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x},${floor}) scale(${facing * scale},${scale})`}>
      {light > 0 ? <polygon points="322,-140 1100,-300 1100,-10 322,-104" fill="#fff1c4" opacity={0.22 * light} /> : null}
      <ellipse cx={0} cy={-6} rx={350} ry={20} fill="#000" opacity={0.4} />
      <path d="M-322,-70 L-322,-150 Q-302,-172 -250,-176 L-182,-252 Q-162,-272 -120,-272 L70,-272 Q112,-270 142,-242 L212,-182 L300,-162 Q326,-152 326,-110 L326,-70Z" fill={color} {...ink} strokeWidth={7} />
      <path d="M-166,-248 L66,-248 L150,-182 L-216,-182Z" fill="#33485a" {...ink} />
      {driver ? <Stick x={0} floor={0} hip={[44, -84]} scale={0.5} look={driver} pose={{ ...STAND, lean: 0.05 }} lookAt={0.9} brows={brows} hideLegs reach={{ handF: [128, -178], handB: [120, -150] }} /> : null}
      {/* door panel over the driver's body, and the pillar */}
      <path d="M-216,-182 L150,-182 L212,-182 L300,-162 Q326,-152 326,-110 L326,-70 L-322,-70 L-322,-150 Q-302,-172 -250,-176Z" fill={color} stroke="none" />
      <path d="M-322,-70 L-322,-150 Q-302,-172 -250,-176 L-216,-182 L212,-182 L300,-162 Q326,-152 326,-110 L326,-70" fill="none" {...ink} strokeWidth={7} />
      <line x1={-216} y1={-182} x2={212} y2={-182} stroke={C.ink} strokeWidth={5} />
      <line x1={-40} y1={-248} x2={-40} y2={-78} stroke={C.ink} strokeWidth={6} />
      <line x1={152} y1={-182} x2={158} y2={-78} stroke={C.ink} strokeWidth={4} />
      <rect x={-20} y={-160} width={44} height={12} rx={6} fill={C.ink} />
      {driver ? <circle cx={128} cy={-178} r={14} fill={driver.limbs ?? driver.body} {...ink} strokeWidth={4} /> : null}
      <ellipse cx={316} cy={-128} rx={12} ry={20} fill="#fffbe8" {...ink} strokeWidth={4} />
      <rect x={-326} y={-140} width={12} height={30} rx={5} fill={C.alertRed} {...ink} strokeWidth={3.5} />
      <rect x={-330} y={-84} width={664} height={18} rx={8} fill="#2a2a2a" {...ink} />
      <Wheel x={-200} r={58} spin={spin} rim="#c9ced3" />
      <Wheel x={200} r={58} spin={spin} rim="#c9ced3" />
      {cold
        ? [0, 1, 2].map((i) => {
            const t = ((frame + i * 14) % 42) / 42;
            return (
              <text key={i} x={-60 + i * 70 + Math.sin(frame / 9 + i) * 10} y={-290 - t * 90} textAnchor="middle" fontSize={46} fill="#bfe9ff" opacity={1 - t}>*</text>
            );
          })
        : null}
    </g>
  );
};

// ---------- sets ----------
export const SF2 = { floor: 1660 };

/** Night road outside town: dark hills, one street lamp, guard rail, centre line. `lamp` = light strength. */
export const DaanGabi: React.FC<{ lamp?: number; scroll?: number }> = ({ lamp = 1, scroll = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <defs>
        <linearGradient id="dgSky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#08080f" />
          <stop offset="1" stopColor="#1b1826" />
        </linearGradient>
        <linearGradient id="dgCone" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffd98a" stopOpacity={0.5} />
          <stop offset="1" stopColor="#ffd98a" stopOpacity={0.02} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#dgSky)" />
      {Array.from({ length: 50 }).map((_, i) => (
        <circle key={i} cx={random(`dx${i}`) * 1080} cy={random(`dy${i}`) * 1000} r={1.4 + random(`dr${i}`) * 2} fill="#fffbe8" opacity={0.2 + 0.4 * Math.abs(Math.sin(frame / 24 + i))} />
      ))}
      <circle cx={860} cy={360} r={70} fill="#efe9d6" opacity={0.9} />
      <circle cx={888} cy={340} r={62} fill="#0d0c16" />
      <path d="M0,1380 Q200,1180 420,1320 T820,1260 T1080,1340 L1080,1500 L0,1500Z" fill="#0f0d17" />
      {/* lamp */}
      <rect x={196} y={820} width={20} height={690} fill="#1c1a22" {...ink} />
      <path d="M206,830 Q206,770 300,772" stroke={C.ink} strokeWidth={18} fill="none" strokeLinecap="round" />
      <rect x={284} y={760} width={70} height={26} rx={10} fill="#2a2a2a" {...ink} />
      <polygon points="296,786 344,786 640,1700 30,1700" fill="url(#dgCone)" opacity={lamp} />
      <circle cx={320} cy={790} r={14} fill="#fff1c4" opacity={lamp} />
      {/* rail */}
      <rect x={0} y={1440} width={1080} height={26} fill="#3a3942" {...ink} />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={(((i * 150 - scroll) % 1200) + 1200) % 1200 - 60} y={1440} width={18} height={86} fill="#2a2932" {...ink} strokeWidth={3.5} />
      ))}
      <rect x={0} y={1520} width={1080} height={400} fill="#15141a" />
      {Array.from({ length: 5 }).map((_, i) => (
        <rect key={i} x={(((i * 300 - scroll * 1.6) % 1500) + 1500) % 1500 - 210} y={1800} width={170} height={14} fill="#3a3942" />
      ))}
    </g>
  );
};

/** Motor shop: tool board, tyre stack, sign, work lamp. */
export const Talyer: React.FC = () => (
  <g>
    <defs>
      <radialGradient id="tyLamp">
        <stop offset="0" stopColor="#ffd98a" stopOpacity={0.6} />
        <stop offset="1" stopColor="#ffd98a" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="#2b2622" />
    {Array.from({ length: 12 }).map((_, i) => (
      <line key={i} x1={0} y1={i * 130} x2={1080} y2={i * 130} stroke="#241f1b" strokeWidth={6} />
    ))}
    <rect x={90} y={520} width={900} height={120} fill={C.alertRed} {...ink} strokeWidth={7} />
    <text x={540} y={606} textAnchor="middle" fontFamily={FONT.title} fontSize={78} fill="#fff1c4" letterSpacing={3}>MOTOR PARTS &amp; ACCESSORIES</text>
    {/* tool board */}
    <rect x={610} y={720} width={390} height={330} fill="#4a3324" {...ink} />
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(${670 + i * 90},770)`}>
        <rect x={-8} y={0} width={16} height={170 + (i % 2) * 40} rx={7} fill={C.steel} {...ink} strokeWidth={3.5} />
        <circle cx={0} cy={0} r={20} fill="none" stroke={C.steel} strokeWidth={12} />
        <circle cx={0} cy={0} r={20} fill="none" stroke={C.ink} strokeWidth={3} />
      </g>
    ))}
    {/* tyres */}
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <ellipse cx={150} cy={1560 - i * 78} rx={120} ry={44} fill="#17130f" {...ink} strokeWidth={6} />
        <ellipse cx={150} cy={1552 - i * 78} rx={56} ry={18} fill="#2b2622" stroke={C.ink} strokeWidth={4} />
      </g>
    ))}
    <line x1={420} y1={0} x2={420} y2={360} stroke={C.ink} strokeWidth={5} />
    <path d="M370,360 h100 l30,60 h-160Z" fill="#3a3942" {...ink} />
    <circle cx={420} cy={440} r={420} fill="url(#tyLamp)" />
    <rect x={0} y={SF2.floor - 60} width={1080} height={400} fill="#191512" />
    <ellipse cx={520} cy={SF2.floor + 30} rx={300} ry={40} fill="#0d0b09" opacity={0.7} />
  </g>
);
