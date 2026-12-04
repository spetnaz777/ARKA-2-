import { ToolLogo } from "./tool-logos";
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
          <ToolLogo name="OpenAI" label="OpenAI" />
          <ToolLogo name="ClaudeAI" label="Claude" />
          <ToolLogo name="GoogleGemini" label="Google Gemini" />
          <ToolLogo name="Github" label="GitHub" />
          <ToolLogo name="Vercel" label="Vercel" />
          <ToolLogo name="Replicate" label="Replicate" />
          <ToolLogo name="Cursor" label="Cursor" />
          <ToolLogo name="Grok" label="Grok" />
        </div>
      </div>
    </section>
  );
}
