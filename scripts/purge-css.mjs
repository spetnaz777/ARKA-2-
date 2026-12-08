// Drops CSS rules that no page can ever match.
//
// The single stylesheet still carries every earlier design of the site
// (index.css, redesign.css, clarity.css, ...), about 340 KB, and phones
// download and parse all of it before the first paint. This keeps only rules
// whose classes, ids and attributes appear somewhere in what the site really
// ships: every prerendered page plus every client script (so classes that are
// only added at runtime, such as is-near or gate-done, are kept too).
// Nothing is rewritten; a rule either stays exactly as it was or goes.
// Tailwind's own layers are left whole: Tailwind already emits only the
// utilities it found in the source, and their class names (arbitrary values,
// variants, quotes inside brackets) are not worth second-guessing.
import fs from "node:fs";
import path from "node:path";
import { PurgeCSS } from "purgecss";

// Every word-like run, so names inside template strings and selectors count.
function extract(content) {
  return [...new Set(content.match(/[\w-]+/g) ?? [])];
}

// Top-level @layer blocks and statements (Tailwind), lifted out before the
// purge and put back in the same place afterwards.
function liftLayers(css) {
  const layers = [];
  let out = "";
  let i = 0;
  let top = 0;
  while (i < css.length) {
    const at = css.indexOf("@layer", i);
    if (at < 0) break;
    const before = css.slice(i, at);
    out += before;
    top += depthAt(before);
    if (top !== 0) throw new Error("purge-css: nested @layer is not supported");
    let j = at;
    let depth = 0;
    let quote = "";
    for (; j < css.length; j++) {
      const c = css[j];
      if (c === "\\") j++; // escaped character (Tailwind selectors escape quotes)
      else if (quote) {
        if (c === quote) quote = "";
      } else if (c === '"' || c === "'") quote = c;
      else if (c === "{") depth++;
      else if (c === "}") {
        depth--;
        if (depth === 0) break;
      } else if (c === ";" && depth === 0) break;
    }
    if (j >= css.length) throw new Error("purge-css: unterminated @layer");
    layers.push(css.slice(at, j + 1));
    out += `.purge-keep-${layers.length - 1}{--k:0}`;
    i = j + 1;
  }
  out += css.slice(i);
  return { rest: out, layers };
}

// brace depth at the end of `css`, ignoring strings and escaped characters
function depthAt(css) {
  let d = 0;
  let quote = "";
  for (let j = 0; j < css.length; j++) {
    const c = css[j];
    if (c === "\\") j++;
    else if (quote) {
      if (c === quote) quote = "";
    } else if (c === '"' || c === "'") quote = c;
    else if (c === "{") d++;
    else if (c === "}") d--;
  }
  return d;
}

/**
 * @param {string} css  the built stylesheet
 * @param {string[]} pages  the HTML of every prerendered page
 * @param {string} assetsDir  dist/assets (all client scripts are scanned)
 */
export async function purgeCss(css, pages, assetsDir) {
  const scripts = fs
    .readdirSync(assetsDir)
    .filter((f) => f.endsWith(".js"))
    .map((f) => ({ raw: fs.readFileSync(path.join(assetsDir, f), "utf8"), extension: "js" }));
  if (depthAt(css) !== 0) throw new Error("purge-css: unbalanced stylesheet");
  const { rest, layers } = liftLayers(css);
  const [result] = await new PurgeCSS().purge({
    content: [...pages.map((raw) => ({ raw, extension: "html" })), ...scripts],
    css: [{ raw: rest }],
    defaultExtractor: extract,
    extractors: [{ extractor: extract, extensions: ["html", "js"] }],
    keyframes: true, // unused @keyframes go; used ones are checked below
    fontFace: false, // fonts are also used by canvas text (the halftone ARKA)
    variables: false,
    safelist: {
      // runtime state classes, kept even if a script builds the name
      standard: [/^is-/, /^has-/, /^gate-/, /^intro-/, /^lg-/, /^purge-keep-/, "js"],
    },
  });
  let out = result.css;
  layers.forEach((layer, n) => {
    const mark = new RegExp(`\\.purge-keep-${n}\\s*\\{\\s*--k\\s*:\\s*0;?\\s*\\}`);
    if (!mark.test(out)) throw new Error(`purge-css: lost Tailwind layer ${n}`);
    out = out.replace(mark, () => layer);
  });

  // every animation the kept rules use must still have its @keyframes
  const defined = new Set([...out.matchAll(/@(?:-webkit-)?keyframes\s+([\w-]+)/g)].map((m) => m[1]));
  const before = new Set([...css.matchAll(/@(?:-webkit-)?keyframes\s+([\w-]+)/g)].map((m) => m[1]));
  for (const m of out.matchAll(/animation(?:-name)?\s*:\s*([^;}]+)/g)) {
    for (const word of m[1].split(/[\s,]+/)) {
      if (before.has(word) && !defined.has(word)) throw new Error(`purge-css: @keyframes ${word} was removed but is still used`);
    }
  }
  return out;
}
