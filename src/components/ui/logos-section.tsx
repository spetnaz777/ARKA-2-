import { ClaudeAI, Cursor, Github, GoogleGemini, Grok, OpenAI, Replicate, Vercel } from "@designali/logos";
import { GridPattern } from "./grid-pattern";

export default function LogosSection() {
  return (
    <section
      className="logos-sec" data-tone="light"
      aria-label="Tools behind every ARKA build"
    >
      {/* perspective grid floor */}
      <div className="logos-sec__bg" aria-hidden="true">
        <div className="logos-sec__gradient" />
        <div className="logos-sec__grid-wrap">
          <GridPattern width={50} height={30} className="logos-sec__grid" />
        </div>
      </div>

      <div className="logos-sec__inner container">
        <p className="eyebrow logos-sec__label">The tools behind every ARKA build.</p>
        <div className="logos-sec__row">
          <OpenAI size={36} />
          <ClaudeAI size={36} />
          <GoogleGemini size={36} />
          <Github size={36} />
          <Vercel size={36} />
          <Replicate size={36} />
          <Cursor size={36} />
          <Grok size={36} />
        </div>
      </div>
    </section>
  );
}
