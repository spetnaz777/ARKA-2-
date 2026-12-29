import type React from "react";

/** The three sizes of one forest photo (public/media/night). */
export const photoVars = (n: number) => {
  const b = `/media/night/f${String(n).padStart(2, "0")}`;
  return { "--tall": `url("${b}-tall.avif")`, "--mid": `image-set(url("${b}-1440.avif") type("image/avif"), url("${b}-1440.webp") type("image/webp"))`, "--big": `image-set(url("${b}-2560.avif") type("image/avif"), url("${b}-1440.webp") type("image/webp"))` } as React.CSSProperties;
};
