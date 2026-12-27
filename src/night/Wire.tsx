/* The cyber lines: two rails run the length of every page, step sideways at
   45 degrees, and cross behind the glass, where the lenses bend them. Built
   from percent-placed SVG pieces, so every corner is a true 45 degrees at any
   size without measuring. Light travels along the straight runs. */
type Jog = [number, number];
const Rail = ({ j, cut }: { j: Jog; cut: number }) => (
  <>
    <line x1="4" x2="4" y1="0" y2={`${j[0]}%`} />
    <svg y={`${j[0]}%`} height={`${j[1] - j[0]}%`} width="60"><path d={`M4 0 L${4 + cut} ${cut} V9999`} /></svg>
    <svg y={`${j[1]}%`} height={`${100 - j[1]}%`} width="60"><path d={`M${4 + cut} 0 L4 ${cut} V9999`} /></svg>
  </>
);
const Node = ({ y, x = 4, solid }: { y: string; x?: number; solid?: boolean }) => <circle className={solid ? "w-on" : ""} cx={x} cy={y} r={solid ? 2.5 : 3.5} />;

/** `jog`: where the left rail steps in and back out (percent). `cross`: a trace that crosses the section at that height. */
export function Wire({ jog = [22, 64], cross, top }: { jog?: Jog; cross?: number; top?: boolean }) {
  return (
    <div className={`w${top ? " w--top" : ""}`} aria-hidden="true">
      <svg className="w-side w-l w-big" width="60" height="100%"><Rail j={jog} cut={30} /><Node y={`${jog[0]}%`} /><Node y={`${jog[1]}%`} x={34} solid /></svg>
      <svg className="w-side w-l w-small" width="60" height="100%"><Rail j={jog} cut={6} /><Node y={`${jog[0]}%`} solid /></svg>
      <svg className="w-side w-r" width="60" height="100%"><line x1="4" x2="4" y1="0" y2="100%" /><Node y={`${Math.min(92, jog[1] + 14)}%`} /></svg>
      {/* the light that follows you down the page */}
      <span className="w-fill" data-once=""><svg className="w-side w-l w-big" width="60" height="100%"><Rail j={jog} cut={30} /></svg><svg className="w-side w-l w-small" width="60" height="100%"><Rail j={jog} cut={6} /></svg></span>
      <span className="w-run" data-once=""><i /></span>
      <span className="w-tick" style={{ top: `${jog[0] + 6}%` }} />
      {cross !== undefined && <svg className="w-sl" style={{ top: `${jog[1]}%` }} width="40" height="12"><path d="M0 12 L12 0 M9 12 L21 0 M18 12 L30 0 M27 12 L39 0" /></svg>}
      {top && <><svg className="w-cap w-l" width="60" height="60"><path d="M4 60 V36 L36 4 H60" /><circle cx="36" cy="4" r="3.5" /></svg><svg className="w-cap w-r" width="60" height="60"><path d="M4 60 V36 L36 4 H60" /><circle cx="36" cy="4" r="3.5" /></svg><span className="w-lid" /></>}
      {cross !== undefined && (
        <span className="w-x" style={{ top: `${cross}%` }}>
          <b /><svg width="34" height="34"><path d="M0 .5 H1 L33 32.500 H34" /></svg><b />
          <em data-once="" />
        </span>
      )}
    </div>
  );
}

/** Closes the page's frame, mirroring the one at the top. */
export function WireEnd() {
  return (
    <div className="w w--end" aria-hidden="true">
      <span className="w-side w-ln w-l" /><span className="w-side w-ln w-r" />
      <svg className="w-cap w-l" width="60" height="60"><path d="M4 0 V24 L36 56 H60" /><circle cx="36" cy="56" r="3.5" /></svg>
      <svg className="w-cap w-r" width="60" height="60"><path d="M4 0 V24 L36 56 H60" /><circle cx="36" cy="56" r="3.5" /></svg>
      <span className="w-lid" />
    </div>
  );
}
