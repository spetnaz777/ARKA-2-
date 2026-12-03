"use client";

import React from "react";

/* Liquid Glass — ARKA dark variant.
   Works on both dark (data-tone=dark) and light scenes.
   The SVG filter renders once; GlassFilter adds the <filter> element
   to the existing GlassDefs inline SVG instead of a new one. */

interface GlassEffectProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  href?: string;
  target?: string;
  dark?: boolean;
  onClick?: () => void;
}

export const LiquidGlassEffect: React.FC<GlassEffectProps> = ({
  children,
  className = "",
  style = {},
  href,
  target = "_blank",
  dark = false,
  onClick,
}) => {
  const glassStyle: React.CSSProperties = {
    backdropFilter: "blur(20px) saturate(1.8) brightness(1.06)",
    WebkitBackdropFilter: "blur(20px) saturate(1.8) brightness(1.06)",
    boxShadow: dark
      ? "inset 0 1.5px 1.5px rgba(255,255,255,0.38), inset 0 0 0 1px rgba(255,255,255,0.12), inset 0 -1px 2px rgba(0,0,0,0.3), 0 24px 56px -24px rgba(0,0,0,0.75), 0 2px 8px rgba(0,0,0,0.25)"
      : "inset 0 1.5px 1.5px rgba(255,255,255,0.75), inset 0 0 0 1px rgba(255,255,255,0.22), inset 0 -1px 1px rgba(0,0,0,0.06), 0 20px 48px -20px rgba(0,0,0,0.3), 0 2px 8px rgba(0,0,0,0.05)",
    transitionTimingFunction: "cubic-bezier(0.25, 0.1, 0.25, 1)",
    ...style,
  };

  const bg = dark ? "rgba(14,14,20,0.42)" : "rgba(255,255,255,0.14)";

  const content = (
    <div
      className={`relative flex font-medium overflow-hidden cursor-pointer transition-all duration-300 ${className}`}
      style={glassStyle}
      onClick={onClick}
    >
      {/* Displacement glass layer */}
      <div
        className="absolute inset-0 z-0 overflow-hidden rounded-inherit"
        style={{
          backdropFilter: "blur(3px)",
          WebkitBackdropFilter: "blur(3px)",
          filter: "url(#arka-glass-distortion)",
          isolation: "isolate",
          borderRadius: "inherit",
        }}
      />
      {/* Fill tint */}
      <div
        className="absolute inset-0 z-10"
        style={{ background: bg, borderRadius: "inherit" }}
      />
      {/* Top specular gradient */}
      <div
        className="absolute inset-0 z-20 overflow-hidden"
        style={{
          borderRadius: "inherit",
          background: dark
            ? "linear-gradient(135deg, rgba(255,255,255,0.14) 0%, transparent 60%)"
            : "linear-gradient(135deg, rgba(255,255,255,0.45) 0%, transparent 60%)",
        }}
      />
      {/* Inner rim */}
      <div
        className="absolute inset-0 z-20 overflow-hidden"
        style={{
          borderRadius: "inherit",
          boxShadow: dark
            ? "inset 2px 2px 1px rgba(255,255,255,0.28), inset -1px -1px 1px rgba(255,255,255,0.1)"
            : "inset 2px 2px 1px rgba(255,255,255,0.65), inset -1px -1px 1px rgba(255,255,255,0.4)",
        }}
      />
      {/* Content */}
      <div className="relative z-30">{children}</div>
    </div>
  );

  return href ? (
    <a href={href} target={target} rel="noopener noreferrer" className="block">
      {content}
    </a>
  ) : (
    content
  );
};

/* The SVG distortion filter — render this ONCE near the top of the page.
   ARKA uses GlassDefs in fx.tsx; this exports the JSX to inject there. */
export const ArkaGlassDistortionFilter: React.FC = () => (
  <filter
    id="arka-glass-distortion"
    x="0%"
    y="0%"
    width="100%"
    height="100%"
    filterUnits="objectBoundingBox"
    colorInterpolationFilters="sRGB"
  >
    <feTurbulence
      type="fractalNoise"
      baseFrequency="0.0015 0.006"
      numOctaves="1"
      seed="17"
      result="turbulence"
    />
    <feComponentTransfer in="turbulence" result="mapped">
      <feFuncR type="gamma" amplitude="1" exponent="10" offset="0.5" />
      <feFuncG type="gamma" amplitude="0" exponent="1" offset="0" />
      <feFuncB type="gamma" amplitude="0" exponent="1" offset="0.5" />
    </feComponentTransfer>
    <feGaussianBlur in="turbulence" stdDeviation="2.5" result="softMap" />
    <feSpecularLighting
      in="softMap"
      surfaceScale="4"
      specularConstant="1"
      specularExponent="80"
      lightingColor="white"
      result="specLight"
    >
      <fePointLight x="-200" y="-200" z="300" />
    </feSpecularLighting>
    <feComposite
      in="specLight"
      operator="arithmetic"
      k1="0"
      k2="1"
      k3="1"
      k4="0"
      result="litImage"
    />
    <feDisplacementMap
      in="SourceGraphic"
      in2="softMap"
      scale="120"
      xChannelSelector="R"
      yChannelSelector="G"
    />
  </filter>
);

export default LiquidGlassEffect;
