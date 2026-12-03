import React from "react";

/* Liquid glass, from the supplied component: a backdrop layer warped by
   #glass-distortion, a white tint layer, an inset rim, a soft drop shadow and a
   bouncy hover. The layers live on ::before/::after of `.lg` (redesign.css) so
   any button or card becomes glass by adding the class. The warp runs on
   Chromium only (html.lg-refract); elsewhere the same layers render with a plain blur. */

export function GlassFilter() {
  return (
    <filter id="glass-distortion" x="0%" y="0%" width="100%" height="100%" filterUnits="objectBoundingBox">
      <feTurbulence type="fractalNoise" baseFrequency="0.001 0.005" numOctaves={1} seed={17} result="turbulence" />
      <feComponentTransfer in="turbulence" result="mapped">
        <feFuncR type="gamma" amplitude={1} exponent={10} offset={0.5} />
        <feFuncG type="gamma" amplitude={0} exponent={1} offset={0} />
        <feFuncB type="gamma" amplitude={0} exponent={1} offset={0.5} />
      </feComponentTransfer>
      <feGaussianBlur in="turbulence" stdDeviation={3} result="softMap" />
      <feSpecularLighting in="softMap" surfaceScale={5} specularConstant={1} specularExponent={100} lightingColor="white" result="specLight">
        <fePointLight x={-200} y={-200} z={300} />
      </feSpecularLighting>
      <feComposite in="specLight" operator="arithmetic" k1={0} k2={1} k3={1} k4={0} result="litImage" />
      <feDisplacementMap in="SourceGraphic" in2="softMap" scale={200} xChannelSelector="R" yChannelSelector="G" />
    </filter>
  );
}

type Variant = "btn" | "card" | "pill";

export function LiquidGlass({
  as: Tag = "div",
  variant = "card",
  solid = false,
  className = "",
  children,
  ...rest
}: {
  as?: React.ElementType;
  variant?: Variant;
  solid?: boolean;
  className?: string;
  children: React.ReactNode;
} & Record<string, unknown>) {
  return (
    <Tag className={`lg lg--${variant}${solid ? " lg--solid" : ""} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

export default LiquidGlass;
