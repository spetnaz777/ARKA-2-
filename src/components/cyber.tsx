import { CircuitFrame, Place, type FrameSpec, type Node, type Trace } from "./graphics";

/* Reference-style cyber linework: a thick + thin rail pair running in parallel
   through exact 45° jogs, hollow ring nodes along the thin rail, slanted tick
   marks, a mirrored hairline rail on the other side and chamfered blocks.
   Strokes inherit the section tone (black on light, white on dark) via redesign.css.
   Rails sit in the gutter outside the content container (L/R anchors), so they
   never cross text; below 1440px they collapse to slim edge rails. */

type Side = "left" | "right";

function railPair(side: Side, jog: number, top = "t0", bottom = "b0"): Trace[] {
  const a =(o: number) => (side === "left" ? `L${-o}` : `R+${o}`);
  const out = 92, inn = 52; // thick rail: out → in at the jog
  const thick = `${a(out)},${top} ${a(out)},t${jog} ${a(inn)},t${jog + 40} ${a(inn)},b-${jog + 40} ${a(out)},b-${jog} ${a(out)},${bottom}`;
  const thin = `${a(out - 14)},${top} ${a(out - 14)},t${jog} ${a(inn - 14)},t${jog + 40} ${a(inn - 14)},b-${jog + 40} ${a(out - 14)},b-${jog} ${a(out - 14)},${bottom}`;
  return [
    { pts: thick, tone: "thick" },
    { pts: thin, tone: "line" },
  ];
}

function ticks(side: Side, y0: number, n = 3): Trace[] {
  const x = (o: number) => (side === "left" ? `L${-o}` : `R+${o}`);
  return Array.from({ length: n }, (_, i) => {
    const y = y0 + i * 64;
    return { pts: side === "left" ? `${x(10)},t${y + 10} ${x(0)},t${y}` : `${x(0)},t${y + 10} ${x(10)},t${y}`, tone: "ink" as const, draw: false };
  });
}

function rings(side: Side, y0: number, n = 4): Node[] {
  const x = side === "left" ? "L-38" : "R+38";
  return Array.from({ length: n }, (_, i) => ({ at: `${x},t${y0 + i * 72}` }));
}

export function CyberLines({
  side = "left",
  jog = 180,
  n,
  label,
  blocks = true,
  className = "",
}: {
  side?: Side;
  jog?: number;
  /** big stencil numeral, e.g. "01" */
  n?: string;
  /** micro readout beside the numeral */
  label?: string;
  blocks?: boolean;
  className?: string;
}) {
  const other: Side = side === "left" ? "right" : "left";
  const hair = other === "left" ? "L-60" : "R+60";
  const desktop: FrameSpec = {
    traces: [
      ...railPair(side, jog),
      { pts: `${hair},t0 ${hair},b0`, tone: "faint" },
      // a branch from the thin rail into the gutter edge, ending on a ring
      { pts: side === "left" ? `L-38,t${jog + 260} L-18,t${jog + 260}` : `R+38,t${jog + 260} R+18,t${jog + 260}`, tone: "line" },
      ...ticks(side, jog + 120),
    ],
    nodes: [
      ...rings(side, jog + 300),
      { at: side === "left" ? `L-14,t${jog + 260}` : `R+14,t${jog + 260}` },
      { at: `${hair},t${jog}`, kind: "square" },
      { at: `${hair},b-${jog}`, kind: "squareFill" },
    ],
  };
  const mobile: FrameSpec = {
    traces: [
      { pts: "l6,t0 l6,b0", tone: "thick" },
      { pts: "l14,t0 l14,b0", tone: "line" },
      { pts: "r-8,t0 r-8,b0", tone: "faint" },
    ],
    nodes: [{ at: "l14,t96" }, { at: "l14,t150" }, { at: "r-8,t120", kind: "square" }],
  };
  return (
    <>
      <CircuitFrame className={`cy ${className}`} bp={1440} scrub desktop={desktop} mobile={mobile} />
      {blocks && (
        <>
          <Place at={side === "left" ? "L-150,t60" : "R+30,t60"} className="cy-block cy-block--a hide-narrow"><span /></Place>
          <Place at={side === "left" ? "R+30,b-320" : "L-150,b-320"} className="cy-block cy-block--b hide-narrow"><span /></Place>
        </>
      )}
      {n && (
        <Place at="R+0,t40" className="cy-num cy-num--r">
          <span className="cy-num__n">{n}</span>
          {label && <span className="cy-num__l">{label}</span>}
        </Place>
      )}
    </>
  );
}
