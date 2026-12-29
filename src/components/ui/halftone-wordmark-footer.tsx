// @ts-nocheck -- vendored verbatim (21st.dev); written for a less strict tsconfig
"use client"

// Halftone Wordmark Footer — a site footer whose wordmark is set enormous and
// cropped by the bottom edge, printed as a field of halftone dots. Each dot is
// sized by how much of the letter covers its cell, so the type keeps its edges
// at any scale. Move across it and the dots part around the pointer on springs,
// warming in colour as they are pushed off their place; click and a shock ring
// runs through the word. Above it sit the studio line, tracked link columns and
// a back-to-top, separated by a hairline, all over a fine print grain.
//
// One file, React only. A 2D canvas for the dots and the grain, real anchors
// for the links. Every rule in the scoped <style> is .hwf- prefixed and nothing
// is fetched: the faces come from the host page or the fallback stacks.

import * as React from "react"

export interface HalftonePalette {
  /** The footer background. */
  background: string
  /** The dots at rest, and the text. */
  ink: string
  /** The colour a dot warms toward as it is pushed off its place. */
  warm: string
}

export type HalftonePreset = "night" | "paper" | "ember" | "cobalt"

export interface FooterLink {
  label: string
  href?: string
}

export interface FooterColumn {
  title: string
  links: FooterLink[]
}

export interface HalftoneWordmarkFooterProps {
  /** The giant word printed in dots. Lowercase reads best. */
  wordmark?: string
  /** Top-left studio line. */
  label?: string
  /** The muted line under it. */
  meta?: string
  /** Link columns along the top. */
  columns?: FooterColumn[]
  /** Show the back-to-top link. It scrolls the window to 0. Defaults to true. */
  backToTop?: boolean
  /** Starting colours. Defaults to "night". */
  preset?: HalftonePreset
  /** Colour overrides, merged over the preset. */
  palette?: { background?: string; ink?: string; warm?: string }
  /** Distance between dot centres, in CSS px. Defaults to 6. */
  dotGap?: number
  /** How far the pointer pushes, in CSS px. Defaults to 80. */
  radius?: number
  /** How much of the word's cap height hangs below the bottom edge, 0–0.6. Defaults to 0.2. */
  crop?: number
  /**
   * "crop" (default): the word sits on the bottom edge, cropped by `crop`.
   * "center": the word is set whole, fitted to the width, with an equal gap (`gap`) above and
   * below it under the link row; the root then sizes itself to fit and `height` is ignored.
   */
  align?: "crop" | "center"
  /** Gap above and below the word when align="center". Any CSS length. */
  gap?: string
  /** Print grain over everything, 0–1. Defaults to 0.5. */
  grain?: number
  /** Pointer and click response. Defaults to true. */
  interactive?: boolean
  /** Face for the wordmark. Heavy grotesks print best. */
  fontFamily?: string
  /** Weight of the wordmark. Defaults to 800. */
  fontWeight?: number
  /** Face for the small type. */
  monoFamily?: string
  /** Root height. A definite length, never a percentage. */
  height?: string
  /** Extra root class names. */
  className?: string
}

const PRESETS: { [K in HalftonePreset]: HalftonePalette } = {
  night: { background: "#0c0c0b", ink: "#e9e4da", warm: "#e9762b" },
  paper: { background: "#efebe3", ink: "#17150f", warm: "#c2361c" },
  ember: { background: "#160a06", ink: "#f2c48c", warm: "#ff5a1f" },
  cobalt: { background: "#0d1b4d", ink: "#dfe7ff", warm: "#ffcd3c" },
}

const DEFAULT_COLUMNS: FooterColumn[] = [
  { title: "Work", links: [{ label: "Index" }, { label: "Archive" }, { label: "Journal" }] },
  { title: "Studio", links: [{ label: "About" }, { label: "Process" }, { label: "Careers" }] },
  { title: "Contact", links: [{ label: "hello@halden.co" }, { label: "+47 22 00 41 00" }] },
]

const SANS_STACK = '"Inter Tight", "Inter Variable", "Inter", "Helvetica Neue", Arial, system-ui, sans-serif'
const MONO_STACK = '"JetBrains Mono", "SF Mono", ui-monospace, Menlo, Consolas, monospace'

// #region halftone
// Pure helpers, lifted out and executed by tests/halftone-wordmark-footer.test.mjs.

/** Hex → [r, g, b] in 0–255, or null for anything that isn't #rgb / #rrggbb. */
export function hwfHex(hex: string) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((hex || "").trim())
  if (!m) return null
  const h = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1]
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
}

/** Dot radius for a cell coverage in [0, 1]: area-true, so tone stays even. */
export function hwfRadius(coverage: number, gap: number) {
  const c = coverage < 0 ? 0 : coverage > 1 ? 1 : coverage
  return Math.sqrt(c) * gap * 0.56
}

/**
 * One step of a dot's spring back to home, plus the push from a pointer at
 * (px, py) within radius r. Returns [x, y, vx, vy]. Away from the pointer a
 * displaced dot always heads home and comes to rest.
 */
export function hwfStep(
  x: number, y: number, vx: number, vy: number,
  hx: number, hy: number, px: number, py: number, r: number,
) {
  const dx = x - px
  const dy = y - py
  const d2 = dx * dx + dy * dy
  if (r > 0 && d2 < r * r) {
    const d = Math.sqrt(d2) + 0.001
    const f = (1 - d / r) * 2.6
    vx += (dx / d) * f
    vy += (dy / d) * f
  }
  vx = (vx + (hx - x) * 0.05) * 0.84
  vy = (vy + (hy - y) * 0.05) * 0.84
  return [x + vx, y + vy, vx, vy]
}

/** How warm a dot is drawn: 0 at home, 1 once it is `span` px or more away. */
export function hwfWarmth(x: number, y: number, hx: number, hy: number, span: number) {
  const d = Math.hypot(x - hx, y - hy)
  return span > 0 ? Math.min(1, d / span) : 0
}

/** Font size that sets `measured` (width at 100px) to fill `width` exactly. */
export function hwfFitSize(measured: number, width: number) {
  return measured > 0 ? (width / measured) * 100 : 0
}
// #endregion

// A fixed 256px tile of print grain laid over every frame. It never changes, so it is made
// once per page, not again on every re-layout (resize, theme switch, late font).
let hwfGrainTile: HTMLCanvasElement | null = null
function hwfGrain() {
  if (hwfGrainTile) return hwfGrainTile
  const t = document.createElement("canvas")
  t.width = 256
  t.height = 256
  const g = t.getContext("2d")
  if (g) {
    const id = g.createImageData(256, 256)
    for (let i = 0; i < id.data.length; i += 4) {
      const v = Math.random() * 255
      id.data[i] = id.data[i + 1] = id.data[i + 2] = v
      id.data[i + 3] = Math.random() < 0.5 ? 0 : 255
    }
    g.putImageData(id, 0, 0)
  }
  return (hwfGrainTile = t)
}

const HWF_CSS = `
.hwf-root {
  position: relative; width: 100%; overflow: hidden; isolation: isolate;
  background: var(--hwf-bg); color: var(--hwf-ink); -webkit-font-smoothing: antialiased;
}
.hwf-root canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; max-width: none; }
.hwf-top {
  position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1.25fr) repeat(3, minmax(0, 1fr));
  gap: 24px; padding: clamp(22px, 3.4vw, 40px) clamp(20px, 3.4vw, 44px) 0;
  font-family: var(--hwf-mono); font-size: 10.5px; letter-spacing: .18em; text-transform: uppercase; line-height: 1.75;
}
.hwf-brand strong { display: block; font-weight: 500; }
.hwf-brand span { opacity: .45; }
.hwf-col h3 { margin: 0; font: inherit; opacity: .4; font-weight: 500; }
.hwf-col ul { list-style: none; margin: 0; padding: 0; }
.hwf-col a, .hwf-up {
  color: inherit; text-decoration: none; opacity: .78; background: none; border: 0; padding: 0;
  font: inherit; letter-spacing: inherit; text-transform: inherit; cursor: pointer;
  background-image: linear-gradient(currentColor, currentColor); background-size: 0% 1px;
  background-repeat: no-repeat; background-position: 0 100%; transition: opacity .25s ease, background-size .35s cubic-bezier(.2,.7,.1,1);
}
.hwf-col a:hover, .hwf-up:hover { opacity: 1; background-size: 100% 1px; }
.hwf-col a:focus-visible, .hwf-up:focus-visible { outline: 1px solid currentColor; outline-offset: 3px; opacity: 1; }
.hwf-rule {
  position: relative; z-index: 1; display: flex; justify-content: flex-end; align-items: center; gap: 16px;
  margin: clamp(18px, 2.6vw, 30px) clamp(20px, 3.4vw, 44px) 0; padding-top: 12px;
  border-top: 0.5px solid color-mix(in srgb, var(--hwf-ink) 16%, transparent);
  font-family: var(--hwf-mono); font-size: 10.5px; letter-spacing: .18em; text-transform: uppercase;
}
.hwf-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
/* Centred: an empty rule is just the hairline, so the gap above the word starts at the line */
.hwf-centered .hwf-rule:empty { padding-top: 0; }
.hwf-stage {
  position: relative; box-sizing: border-box; padding-block: var(--hwf-gap);
  /* --hwf-word is measured and set in JS; the fallback is close enough that nothing jumps */
  height: calc(2 * var(--hwf-gap) + var(--hwf-word, 17.5vw));
}
@media (max-width: 720px) {
  .hwf-top { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); row-gap: 18px; }
  .hwf-brand { grid-column: 1 / -1; }
}
@media (prefers-reduced-motion: reduce) {
  .hwf-col a, .hwf-up { transition: none; }
}
`

export default function HalftoneWordmarkFooter({
  wordmark = "halden",
  label = "Halden Studio",
  meta = "©2026 · Oslo / Lisbon",
  columns = DEFAULT_COLUMNS,
  backToTop = true,
  preset = "night",
  palette,
  dotGap = 6,
  radius = 80,
  crop = 0.2,
  align = "crop",
  gap = "clamp(36px, 6vw, 96px)",
  grain = 0.5,
  interactive = true,
  fontFamily = SANS_STACK,
  fontWeight = 800,
  monoFamily = MONO_STACK,
  height = "560px",
  className = "",
}: HalftoneWordmarkFooterProps) {
  const colors = { ...(PRESETS[preset] || PRESETS.night), ...(palette || {}) }
  const rootRef = React.useRef(null as HTMLElement | null)
  const canvasRef = React.useRef(null as HTMLCanvasElement | null)
  const stageRef = React.useRef(null as HTMLDivElement | null)
  const centered = align === "center"
  const opts = React.useRef({ colors, dotGap, radius, crop, centered, grain, interactive, fontFamily, fontWeight, wordmark })
  opts.current = { colors, dotGap, radius, crop, centered, grain, interactive, fontFamily, fontWeight, wordmark }
  const key = [wordmark, dotGap, crop, centered, grain, fontFamily, fontWeight, colors.background, colors.ink, colors.warm].join("|")

  React.useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0
    let h = 0
    let dpr = 1
    let px = -1e5
    let py = -1e5
    let raf = 0
    let visible = true
    let awake = true
    let ring = { x: 0, y: 0, t: -1 }
    // Flat arrays: x, y, vx, vy, hx, hy, r per dot.
    let dots = new Float32Array(0)
    let count = 0
    let warmIdx = new Uint32Array(0)
    let grainTile = null as HTMLCanvasElement | null
    const ink = hwfHex(opts.current.colors.ink) || [233, 228, 218]
    const warm = hwfHex(opts.current.colors.warm) || [233, 118, 43]

    const layout = () => {
      const o = opts.current
      w = Math.max(1, Math.round(root.getBoundingClientRect().width))
      const word = o.wordmark || " "

      // Size the word: edge to edge when cropped; whole, with a small even margin, when centred.
      const probe = document.createElement("canvas").getContext("2d")
      if (!probe) return
      probe.font = o.fontWeight + " 100px " + o.fontFamily
      const at100 = probe.measureText(word)
      // Centred mode fits the inked letters themselves (not the advance), so the side margins
      // are truly even.
      const ink100 = (at100.actualBoundingBoxLeft || 0) + (at100.actualBoundingBoxRight || 0)
      const span = o.centered ? w - 2 * Math.max(12, w * 0.025) : w * 1.02
      const fit = hwfFitSize(o.centered && ink100 > 0 ? ink100 : at100.width, span)
      const font = o.fontWeight + " " + fit + "px " + o.fontFamily
      probe.font = font
      const box = probe.measureText(word)
      const cap = box.actualBoundingBoxAscent || fit * 0.72
      const desc = Math.max(0, box.actualBoundingBoxDescent || 0)
      const inkL = box.actualBoundingBoxLeft || 0
      const inkW = inkL + (box.actualBoundingBoxRight || 0)
      const x = o.centered && inkW > 0 ? (w - inkW) / 2 + inkL : (w - box.width) / 2

      // Centred: the stage under the link row is exactly gap + word + gap tall, so the space
      // above the letters matches the space below them.
      const stage = stageRef.current
      let baseline = 0
      if (o.centered && stage) {
        stage.style.setProperty("--hwf-word", Math.ceil(cap + desc) + "px")
        const pad = parseFloat(getComputedStyle(stage).paddingTop) || 0
        baseline = stage.offsetTop + pad + cap
      }

      h = Math.max(1, Math.round(root.getBoundingClientRect().height))
      if (!o.centered) baseline = h + cap * Math.max(0, Math.min(0.6, o.crop))
      // very wide screens: keep the canvas under about 4000 real pixels across
      dpr = Math.min(window.devicePixelRatio || 1, 2, Math.max(1, 4000 / w))
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)

      // Set the word once on a 1x mask, then sample it into dots. Only the strip of rows the
      // letters cover is drawn, read back and sampled, not the whole band.
      // past a full-HD screen the dots grow with the word, so it stays a halftone and costs the same
      const gap = Math.max(3, o.dotGap, Math.round(w / 320))
      const cols = Math.ceil(w / gap)
      const gy0 = Math.max(0, Math.floor((baseline - cap) / gap) - 1)
      const gy1 = Math.min(Math.ceil(h / gap), Math.ceil((baseline + desc) / gap) + 1)
      const top = gy0 * gap
      const bandH = Math.max(1, Math.min(h, gy1 * gap) - top)
      const mask = document.createElement("canvas")
      mask.width = w
      mask.height = bandH
      const m = mask.getContext("2d", { willReadFrequently: true })
      if (!m) return
      m.font = font
      m.fillStyle = "#000"
      m.textBaseline = "alphabetic"
      m.fillText(word, x, baseline - top)
      const img = m.getImageData(0, 0, w, bandH).data
      const tmp = []
      for (let gy = gy0; gy < gy1; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          // Coverage: average alpha over a 3×3 sample of the cell.
          let sum = 0
          for (let sy = 0; sy < 3; sy++) {
            for (let sx = 0; sx < 3; sx++) {
              const x = Math.min(w - 1, Math.floor(gx * gap + ((sx + 0.5) * gap) / 3))
              const y = Math.min(bandH - 1, Math.floor(gy * gap + ((sy + 0.5) * gap) / 3) - top)
              sum += img[(y * w + x) * 4 + 3]
            }
          }
          const cov = sum / (9 * 255)
          if (cov < 0.06) continue
          const hx = gx * gap + gap / 2
          const hy = gy * gap + gap / 2
          tmp.push(hx, hy, 0, 0, hx, hy, hwfRadius(cov, gap))
        }
      }
      dots = new Float32Array(tmp)
      count = tmp.length / 7
      inFace = !document.fonts || document.fonts.check(font, word)

      grainTile = hwfGrain()
      awake = true
    }

    const draw = (now: number) => {
      const o = opts.current
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = o.colors.background
      ctx.fillRect(0, 0, w, h)

      const r = o.interactive && !reduced ? Math.max(0, o.radius, w / 19.2) : 0
      const ringAge = ring.t < 0 ? 1e9 : now - ring.t
      const ringR = ringAge * 0.9
      let moving = false
      // Dots at rest share one colour, so they go into a single path and a single fill; only
      // the few that are pushed (and warming) are filled one by one, after.
      if (warmIdx.length < count) warmIdx = new Uint32Array(count)
      let warmN = 0
      ctx.fillStyle = o.colors.ink
      ctx.beginPath()
      for (let i = 0; i < count; i++) {
        const j = i * 7
        let x = dots[j]
        let y = dots[j + 1]
        let vx = dots[j + 2]
        let vy = dots[j + 3]
        const hx = dots[j + 4]
        const hy = dots[j + 5]
        if (!reduced) {
          if (ringAge < 900) {
            const dx = hx - ring.x
            const dy = hy - ring.y
            const d = Math.sqrt(dx * dx + dy * dy) + 0.001
            const band = 1 - Math.min(1, Math.abs(d - ringR) / 26)
            if (band > 0) {
              const f = band * 3.2 * (1 - ringAge / 900)
              vx += (dx / d) * f
              vy += (dy / d) * f
            }
          }
          const s = hwfStep(x, y, vx, vy, hx, hy, px, py, r)
          x = s[0]
          y = s[1]
          vx = s[2]
          vy = s[3]
          if (Math.abs(vx) + Math.abs(vy) > 0.02 || Math.abs(x - hx) + Math.abs(y - hy) > 0.05) moving = true
          else {
            x = hx
            y = hy
            vx = 0
            vy = 0
          }
          dots[j] = x
          dots[j + 1] = y
          dots[j + 2] = vx
          dots[j + 3] = vy
        }
        if (hwfWarmth(x, y, hx, hy, 28) > 0.02) {
          warmIdx[warmN++] = i
        } else {
          const dr = dots[j + 6]
          ctx.moveTo(x + dr, y)
          ctx.arc(x, y, dr, 0, 6.2832)
        }
      }
      ctx.fill()
      for (let n = 0; n < warmN; n++) {
        const j = warmIdx[n] * 7
        const x = dots[j]
        const y = dots[j + 1]
        const k = hwfWarmth(x, y, dots[j + 4], dots[j + 5], 28)
        ctx.fillStyle =
          "rgb(" +
          Math.round(ink[0] + (warm[0] - ink[0]) * k) + "," +
          Math.round(ink[1] + (warm[1] - ink[1]) * k) + "," +
          Math.round(ink[2] + (warm[2] - ink[2]) * k) + ")"
        ctx.beginPath()
        ctx.arc(x, y, dots[j + 6], 0, 6.2832)
        ctx.fill()
      }

      if (grainTile && o.grain > 0) {
        ctx.globalAlpha = Math.min(1, o.grain) * 0.09
        ctx.globalCompositeOperation = "overlay"
        const pattern = ctx.createPattern(grainTile, "repeat")
        if (pattern) {
          ctx.fillStyle = pattern
          ctx.fillRect(0, 0, w, h)
        }
        ctx.globalAlpha = 1
        ctx.globalCompositeOperation = "source-over"
      }
      // Sleep once everything is home and nothing is pushing.
      awake = moving || ringAge < 900 || px > -1e4
    }

    const loop = (now: number) => {
      raf = 0
      if (!visible) return
      draw(now)
      if (awake) raf = requestAnimationFrame(loop)
    }
    const wake = () => {
      awake = true
      if (!raf && visible && laid) raf = requestAnimationFrame(loop)
    }

    const toLocal = (e: PointerEv) => {
      const b = canvas.getBoundingClientRect()
      return [e.clientX - b.left, e.clientY - b.top]
    }
    const onMove = (e: PointerEv) => {
      if (!opts.current.interactive) return
      const p = toLocal(e)
      px = p[0]
      py = p[1]
      wake()
    }
    const onLeave = () => {
      px = -1e5
      py = -1e5
      wake()
    }
    const onDown = (e: PointerEv) => {
      if (!opts.current.interactive || reduced) return
      if ((e.target as HTMLElement).closest("a,button")) return
      const p = toLocal(e)
      ring = { x: p[0], y: p[1], t: performance.now() }
      wake()
    }

    // Nothing is measured or drawn until the band is about a screen away: setting the word and
    // sampling it into dots is real work, and it shouldn't compete with the page's first load.
    // It also waits for the word's own face (sampling a fallback face first meant doing it all
    // twice) and for a quiet moment on the main thread, so it never lands mid-hydration.
    let laid = false
    let inFace = false
    let alive = true
    let asked = false
    const first = () => {
      if (laid || asked) return
      asked = true
      const o = opts.current
      const face: Promise<unknown> = document.fonts?.load
        ? Promise.race([document.fonts.load(o.fontWeight + " 100px " + o.fontFamily, o.wordmark).catch(() => undefined), new Promise((r) => setTimeout(r, 1500))])
        : Promise.resolve()
      face.then(() => {
        const go = () => {
          if (!alive || laid) return
          laid = true
          layout()
          requestAnimationFrame((t) => { if (alive) { draw(t); wake() } })
        }
        if ("requestIdleCallback" in window) window.requestIdleCallback(go, { timeout: 700 })
        else setTimeout(go, 60)
      })
    }
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        near.disconnect()
        first()
      },
      { rootMargin: "100% 0px 100% 0px" },
    )
    near.observe(root)

    root.addEventListener("pointermove", onMove)
    root.addEventListener("pointerleave", onLeave)
    root.addEventListener("pointerdown", onDown)
    // Re-lay out only when the box really changed size (setting the stage height in layout()
    // reports a resize of its own, which would otherwise redo the whole word for nothing).
    const ro = new ResizeObserver(() => {
      if (!laid) return
      const b = root.getBoundingClientRect()
      if (Math.round(b.width) === w && Math.round(b.height) === h) return
      layout()
      wake()
    })
    ro.observe(root)
    const io = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true
      if (visible) wake()
    })
    io.observe(root)
    // A web font that lands after the word was set (a slow connection) re-sets it in its real face.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!alive || !laid || inFace) return
        layout()
        wake()
      })
    }

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      near.disconnect()
      ro.disconnect()
      io.disconnect()
      root.removeEventListener("pointermove", onMove)
      root.removeEventListener("pointerleave", onLeave)
      root.removeEventListener("pointerdown", onDown)
    }
  }, [key])

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer
      ref={rootRef}
      className={"hwf-root " + (centered ? "hwf-centered " : "") + className}
      style={
        {
          height: centered ? "auto" : height,
          "--hwf-gap": gap,
          "--hwf-bg": colors.background,
          "--hwf-ink": colors.ink,
          "--hwf-mono": monoFamily,
        } as React.CSSProperties
      }
    >
      <style>{HWF_CSS}</style>
      <canvas ref={canvasRef} aria-hidden="true" />
      <span className="hwf-sr">{wordmark}</span>
      <div className="hwf-top">
        <div className="hwf-brand">
          <strong>{label}</strong>
          <span>{meta}</span>
        </div>
        {columns.map((col) => (
          <nav className="hwf-col" key={col.title} aria-label={col.title}>
            <h3>{col.title}</h3>
            <ul>
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href || "#"}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="hwf-rule">
        {backToTop ? (
          <button type="button" className="hwf-up" onClick={toTop}>
            Back to top ↑
          </button>
        ) : null}
      </div>
      {centered ? <div ref={stageRef} className="hwf-stage" aria-hidden="true" /> : null}
    </footer>
  )
}

type PointerEv = PointerEvent
