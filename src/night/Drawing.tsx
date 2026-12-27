/* Silver line drawings that draw themselves as you scroll, then light up.
   Every stroke has pathLength 1 and an order (--d, 0-70); lit parts fade in
   at their own order. Motion lives in night.css. */
import React from "react";

export type SceneName = "street" | "chat" | "flow" | "site" | "search" | "plan";
type K = { d: number };
const at = (d: number, extra?: React.CSSProperties) => ({ ["--d" as string]: d, ...extra }) as React.CSSProperties;

const P = ({ d, p, w }: K & { p: string; w?: number }) => <path className="nk" pathLength={1} d={p} style={at(d)} strokeWidth={w} />;
const R = ({ d, x, y, w, h, r = 0 }: K & { x: number; y: number; w: number; h: number; r?: number }) => <rect className="nk" pathLength={1} x={x} y={y} width={w} height={h} rx={r} style={at(d)} />;
const C = ({ d, x, y, r }: K & { x: number; y: number; r: number }) => <circle className="nk" pathLength={1} cx={x} cy={y} r={r} style={at(d)} />;
/** a window: outline first, light later */
const W = ({ d, x, y, w = 14, h = 20, lit = true }: K & { x: number; y: number; w?: number; h?: number; lit?: boolean }) => (
  <>
    {lit && <rect className="nl-lamp" x={x} y={y} width={w} height={h} style={at(d + 22)} />}
    <R d={d} x={x} y={y} w={w} h={h} />
  </>
);
const Dot = ({ d, x, y, r = 4 }: K & { x: number; y: number; r?: number }) => <circle className="nl-dot" cx={x} cy={y} r={r} style={at(d)} />;
const Tick = ({ d, x, y, s = 1 }: K & { x: number; y: number; s?: number }) => <P d={d} p={`M${x} ${y} l${5 * s} ${5 * s} l${10 * s} ${-11 * s}`} w={2.2} />;
/** a signal that keeps travelling along a finished line */
const Pulse = ({ p, t = 0 }: { p: string; t?: number }) => <g className="nl-late" style={at(62)}><path className="nl-pulse" pathLength={1} d={p} style={{ animationDelay: `${t}s` }} /></g>;

/* A night street of the businesses ARKA works for; one line joins them. */
function Street() {
  const joins = ["M95 300 V318 L107 330 H308", "M238 300 V320 L248 330 H308", "M395 300 V320 L385 330 H332", "M540 300 V318 L528 330 H332"];
  return (
    <>
      <C d={0} x={320} y={52} r={24} />
      <path className="nl-lamp nl-soft" d="M320 28 a24 24 0 0 1 0 48 a34 34 0 0 0 0 -48" style={at(8)} />
      <P d={2} p="M10 300 H630" />
      {/* home */}
      <P d={5} p="M40 300 V228 H150 V300" /><P d={9} p="M30 232 L95 178 L160 232" /><P d={12} p="M128 205 V184 H140 V215" />
      <R d={16} x={86} y={262} w={20} h={38} /><W d={18} x={54} y={246} w={20} h={18} /><W d={20} x={118} y={246} w={20} h={18} /><W d={23} x={86} y={208} w={18} h={16} />
      {/* clinic */}
      <P d={10} p="M180 300 V204 H300 V300" /><P d={13} p="M172 204 H308" /><P d={17} p="M234 178 h12 v-12 h8 v12 h12 v8 h-12 v12 h-8 v-12 h-12 z" />
      <R d={19} x={226} y={256} w={28} h={44} /><P d={20} p="M240 256 V300" /><W d={22} x={192} y={222} w={22} h={22} /><W d={24} x={229} y={222} w={22} h={22} /><W d={26} x={266} y={222} w={22} h={22} /><W d={28} x={192} y={262} w={22} h={26} /><W d={30} x={266} y={262} w={22} h={26} />
      {/* restaurant */}
      <P d={16} p="M328 300 V214 H462 V300" /><P d={19} p="M322 232 L330 214 H460 L468 232 q-9 10 -18.250 0 q-9 10 -18.250 0 q-9 10 -18.250 0 q-9 10 -18.250 0 q-9 10 -18.250 0 q-9 10 -18.250 0 q-9 10 -18.250 0 q-9 10 -18.250 0" />
      <W d={24} x={340} y={252} w={42} h={34} /><R d={26} x={391} y={252} w={22} h={48} /><W d={28} x={422} y={252} w={30} h={34} /><P d={22} p="M352 196 H438 M364 196 V214 M426 196 V214" />
      {/* office */}
      <P d={20} p="M486 300 V120 H594 V300" /><P d={23} p="M500 120 V106 H580 V120 M540 106 V84" />
      {[136, 164, 192, 220].map((y, r) => [500, 523, 546, 569].map((x, c) => <W key={`${x}-${y}`} d={26 + r * 2 + c} x={x} y={y} w={12} h={16} lit={(r * 3 + c * 5) % 4 !== 1} />))}
      <R d={34} x={526} y={262} w={28} h={38} /><P d={35} p="M540 262 V300" />
      {/* the line that joins them */}
      {joins.map((p, i) => <P key={p} d={44 + i * 2} p={p} />)}
      {joins.map((p, i) => <Pulse key={p} p={p} t={i * 0.7} />)}
      <C d={52} x={320} y={330} r={12} /><Dot d={60} x={320} y={330} r={5} />
    </>
  );
}

/* A question comes in, an answer goes out, the visit lands in the calendar. */
function Chat() {
  return (
    <>
      <R d={0} x={70} y={30} w={190} h={300} r={30} /><P d={4} p="M140 46 H190" />
      <P d={10} p="M92 84 h104 a12 12 0 0 1 12 12 v22 a12 12 0 0 1 -12 12 h-90 l-14 12 z" /><P d={14} p="M108 100 h78 M108 114 h52" />
      <path className="nl-lamp nl-soft" d="M238 158 h-104 a12 12 0 0 0 -12 12 v36 a12 12 0 0 0 12 12 h90 l14 12 z" style={at(26)} />
      <P d={20} p="M238 158 h-104 a12 12 0 0 0 -12 12 v36 a12 12 0 0 0 12 12 h90 l14 12 z" /><P d={24} p="M138 176 h80 M138 190 h80 M138 204 h46" />
      <P d={28} p="M92 250 h70 a12 12 0 0 1 12 12 v10 a12 12 0 0 1 -12 12 h-56 l-14 12 z" /><P d={31} p="M108 267 h48" />
      <P d={34} p="M260 188 H308 L336 160 H370" /><Pulse p="M260 188 H308 L336 160 H370" />
      <R d={38} x={370} y={76} w={200} h={190} r={16} /><P d={41} p="M370 116 H570 M410 64 V88 M530 64 V88" />
      <P d={44} p="M370 154 H570 M370 191 H570 M370 228 H570 M420 116 V266 M470 116 V266 M520 116 V266" />
      <rect className="nl-lamp" x={470} y={154} width={50} height={37} style={at(56)} /><g className="nl-on"><Tick d={60} x={486} y={173} s={1.1} /></g>
    </>
  );
}

/* Tools joined to one centre: message, calendar, customer list, sheet. */
function Flow() {
  const T = ["M176 90 H228 L272 134", "M176 270 H228 L272 226", "M464 90 H412 L368 134", "M464 270 H412 L368 226"];
  return (
    <>
      <P d={0} p="M320 112 L379 146 V214 L320 248 L261 214 V146 Z" /><path className="nl-lamp nl-soft" d="M320 112 L379 146 V214 L320 248 L261 214 V146 Z" style={at(40)} />
      <P d={6} p="M294 212 L320 150 L346 212 M306 212 L320 178" w={2.4} />
      {T.map((p, i) => <P key={p} d={14 + i * 3} p={p} />)}{T.map((p, i) => <Pulse key={p} p={p} t={i * 0.6} />)}
      <R d={24} x={56} y={54} w={120} h={72} r={14} /><P d={27} p="M56 68 L116 100 L176 68" />
      <R d={28} x={56} y={234} w={120} h={72} r={14} /><P d={31} p="M56 256 H176 M86 224 V242 M146 224 V242" /><rect className="nl-lamp" x={120} y={266} width={22} height={18} style={at(50)} /><P d={33} p="M78 275 h16 M78 291 h30" />
      <R d={32} x={464} y={54} w={120} h={72} r={14} /><C d={35} x={490} y={80} r={10} /><P d={37} p="M474 112 q16 -22 32 0 M522 76 h44 M522 90 h30 M522 104 h38" /><Dot d={54} x={490} y={80} r={5} />
      <R d={36} x={464} y={234} w={120} h={72} r={14} /><P d={39} p="M464 258 H584 M464 282 H584 M504 234 V306 M544 234 V306" /><rect className="nl-lamp" x={504} y={258} width={40} height={24} style={at(58)} />
    </>
  );
}

/* A website being laid out, on a big screen and a phone. */
function Site() {
  return (
    <>
      <R d={0} x={60} y={34} w={420} h={272} r={18} /><P d={4} p="M60 68 H480" /><C d={6} x={82} y={51} r={4} /><C d={7} x={98} y={51} r={4} /><C d={8} x={114} y={51} r={4} /><R d={9} x={170} y={42} w={200} h={18} r={9} />
      <P d={14} p="M88 108 H270 M88 132 H236" w={3} /><P d={18} p="M88 158 H262 M88 172 H220" /><rect className="nl-lamp" x={88} y={190} width={84} height={24} rx={12} style={at(44)} /><R d={21} x={88} y={190} w={84} h={24} r={12} />
      <R d={23} x={296} y={96} w={156} h={118} r={12} /><P d={27} p="M296 190 L336 150 L366 178 L396 142 L452 196" /><C d={29} x={330} y={126} r={10} />
      <R d={31} x={88} y={236} w={112} h={48} r={10} /><R d={33} x={214} y={236} w={112} h={48} r={10} /><R d={35} x={340} y={236} w={112} h={48} r={10} />
      <rect className="nl-back" x={454} y={110} width={124} height={218} rx={24} style={at(36)} /><R d={38} x={454} y={110} w={124} h={218} r={24} /><P d={41} p="M498 124 H534" /><P d={43} p="M474 158 H548 M474 174 H530" w={2.6} /><R d={46} x={474} y={192} w={84} h={58} r={9} /><rect className="nl-lamp" x={474} y={266} width={84} height={24} rx={12} style={at(58)} /><R d={49} x={474} y={266} w={84} h={24} r={12} />
    </>
  );
}

/* Someone searches; you come up, on the list and on the map. */
function Search() {
  return (
    <>
      <R d={0} x={60} y={36} w={380} h={46} r={23} /><C d={4} x={88} y={58} r={9} /><P d={6} p="M95 65 L103 73 M122 59 H270" />
      <path className="nl-lamp nl-soft" d="M76 108 H424 a16 16 0 0 1 16 16 V168 a16 16 0 0 1 -16 16 H76 a16 16 0 0 1 -16 -16 V124 a16 16 0 0 1 16 -16" style={at(42)} /><R d={12} x={60} y={108} w={380} h={76} r={16} /><P d={16} p="M84 134 H262" w={3} /><P d={18} p="M84 152 H396 M84 166 H330" />
      <P d={22} p="M84 214 H232 M84 232 H396" /><P d={26} p="M84 268 H212 M84 286 H372" /><P d={30} p="M60 200 V306" />
      <R d={24} x={466} y={108} w={130} h={198} r={16} /><P d={30} p="M466 170 L520 150 L596 196 M500 306 L524 230 L596 246 M520 150 L506 108 M524 230 L466 218" />
      <P d={40} p="M544 214 c-26 -32 -28 -40 -28 -50 a28 28 0 0 1 56 0 c0 10 -2 18 -28 50 z" w={2.2} /><path className="nl-lamp" d="M544 214 c-26 -32 -28 -40 -28 -50 a28 28 0 0 1 56 0 c0 10 -2 18 -28 50 z" style={at(56)} /><circle className="nl-back" cx={544} cy={164} r={9} style={at(56)} />
    </>
  );
}

/* A plan: the list ticked off, and the route from here to there. */
function Plan() {
  const route = "M330 268 H376 L410 234 V196 L444 162 H492 L526 128 V104";
  return (
    <>
      <P d={0} p="M66 34 H222 L262 74 V326 H66 Z" /><P d={4} p="M222 34 V74 H262" /><P d={8} p="M92 72 H176 " w={3} />
      {[116, 160, 204, 248].map((y, i) => <React.Fragment key={y}><R d={12 + i * 3} x={92} y={y} w={22} h={22} r={6} /><P d={14 + i * 3} p={`M130 ${y + 7} H${i % 2 ? 214 : 232} M130 ${y + 18} H${i % 2 ? 236 : 196}`} /><Tick d={40 + i * 5} x={96} y={y + 11} s={0.95} /></React.Fragment>)}
      <P d={26} p={route} w={2} /><Pulse p={route} />
      <C d={24} x={318} y={268} r={12} /><C d={34} x={410} y={215} r={9} /><C d={38} x={468} y={162} r={9} /><C d={44} x={526} y={80} r={24} />
      <Dot d={30} x={318} y={268} r={5} /><Dot d={40} x={410} y={215} /><Dot d={46} x={468} y={162} /><circle className="nl-lamp" cx={526} cy={80} r={24} style={at(58)} />
      <P d={30} p="M296 326 H590 M346 326 v-8 M396 326 v-8 M446 326 v-8 M496 326 v-8 M546 326 v-8" />
    </>
  );
}

const SCENES: Record<SceneName, () => React.ReactElement> = { street: Street, chat: Chat, flow: Flow, site: Site, search: Search, plan: Plan };

export function Drawing({ scene, className = "" }: { scene: SceneName; className?: string }) {
  const S = SCENES[scene];
  return (
    <svg className={`n-draw ${className}`} viewBox="0 0 640 360" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <S />
    </svg>
  );
}
