// Prerender every route to static HTML with its own <title>, description,
// canonical, Open Graph and JSON-LD, then write sitemap.xml and 404.html.
// Runs after `vite build` (client) and `vite build --ssr` (server entry).
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath, pathToFileURL } from "node:url";
import { purgeCss } from "./purge-css.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssr = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href);
await ssr.prepare(); // route code is split into chunks: load them all before rendering
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const cssLink = template.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
if (!cssLink) throw new Error("stylesheet link missing from dist/index.html");

// Route chunks (see src/App.tsx): the page's own chunk is modulepreloaded so it
// downloads in parallel with the entry script instead of after it. The other
// set is listed in <meta name="arka-prefetch">; src/main.tsx prefetches it
// (download only, nothing runs) once the page has loaded and gone idle, so it
// never competes with the first paint but the first click to another kind of
// page is still quick.
const manifestPath = path.join(dist, ".vite", "manifest.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
fs.rmSync(path.join(dist, ".vite"), { recursive: true, force: true }); // not for the public site
function chunkFiles(key, seen = new Set()) {
  const m = manifest[key];
  if (!m || seen.has(key) || m.isEntry) return [];
  seen.add(key);
  return [m.file, ...(m.imports ?? []).flatMap((k) => chunkFiles(k, seen))];
}
const ROUTE_CHUNKS = { home: chunkFiles("src/night/Home.tsx"), pages: chunkFiles("src/hx/routes.tsx") };
if (!ROUTE_CHUNKS.home.length || !ROUTE_CHUNKS.pages.length) throw new Error("route chunks missing from the Vite manifest");
function chunkLinks(urlPath) {
  const own = urlPath === "/" ? ROUTE_CHUNKS.home : ROUTE_CHUNKS.pages;
  const other = (urlPath === "/" ? ROUTE_CHUNKS.pages : ROUTE_CHUNKS.home).filter((f) => !own.includes(f));
  return [
    ...own.map((f) => `<link rel="modulepreload" crossorigin href="/${f}" />`),
    other.length ? `<meta name="arka-prefetch" content="${other.map((f) => `/${f}`).join(" ")}" />` : "",
  ];
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const DEFAULT_OG = "https://www.arkalegion.com/og/home.jpg";
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

function head(meta, urlPath) {
  const url = ssr.canonical(urlPath);
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.noindex
      ? `<meta name="robots" content="noindex, follow" />`
      : `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    meta.noindex ? "" : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    meta.noindex ? "" : `<link rel="alternate" hreflang="en-CA" href="${url}" />`,
    meta.noindex ? "" : `<link rel="alternate" hreflang="x-default" href="${url}" />`,
    `<meta property="og:type" content="${meta.ogType ?? "website"}" />`,
    `<meta property="og:image" content="${meta.ogImage ?? DEFAULT_OG}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(meta.ogImageAlt ?? meta.title)}" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${meta.ogImage ?? DEFAULT_OG}" />`,
    `<meta name="twitter:image:alt" content="${esc(meta.ogImageAlt ?? meta.title)}" />`,
    ...(meta.preload ?? []).map((l) =>
      l.srcset
        ? `<link rel="preload" as="image" type="${l.type}" imagesrcset="${l.srcset}" imagesizes="${l.sizes ?? "100vw"}" fetchpriority="high" />`
        : `<link rel="preload" as="image" href="${l.href}" type="${l.type}"${l.media ? ` media="${l.media}"` : ""} fetchpriority="high" />`,
    ),
    ...(meta.jsonLd ?? []).map((o) => `<script type="application/ld+json">${json(o)}</script>`),
    ...chunkLinks(urlPath),
  ];
  return tags.filter(Boolean).join("\n    ");
}

function page(meta, urlPath, renderPath = urlPath) {
  const html = ssr.render(renderPath);
  // a page that opens on a forest photo preloads that photo (its size depends on the screen)
  const photo = html.match(/class="n-photo" aria-hidden="true" style="--tall:url\(&quot;(.+?)-tall\.avif/)?.[1];
  const load = (size, media) => `<link rel="preload" as="image" type="image/avif" href="${photo}-${size}.avif" media="${media}" fetchpriority="high" />`;
  const pre = photo ? "\n    " + [
    load("tall", "(max-aspect-ratio: 999/1000) and (max-width: 999px)"),
    load("1440", "(min-aspect-ratio: 1/1) and (max-width: 999px), (min-width: 1000px) and (max-width: 1499px) and (max-resolution: 1.49dppx)"),
    load("2560", "(min-width: 1500px), (min-width: 1000px) and (min-resolution: 1.5dppx)"),
  ].join("\n    ") : "";
  return template.replace("<!--head-->", head(meta, urlPath) + pre).replace("<!--app-->", html);
}

const today = new Date().toISOString().slice(0, 10);
const out = []; // [file, html], written once the stylesheet is final
for (const meta of ssr.ROUTES) {
  const file = meta.path === "/" ? path.join(dist, "index.html") : path.join(dist, meta.path.slice(1), "index.html");
  out.push([file, page(meta, meta.path)]);
}
out.push([path.join(dist, "404.html"), page(ssr.NOT_FOUND, "/404")]);
const count = ssr.ROUTES.length;

// Stylesheet: keep only the rules some page or script can match (see
// purge-css.mjs) and publish the result under its own content hash, so it is
// cached for good (vercel.json: /assets are immutable). Kept as a file rather
// than inlined: inlining would add ~25 KB compressed to every HTML response
// and measured no faster on a throttled phone profile.
const cssFile = path.join(dist, cssLink[1]);
const fullCss = fs.readFileSync(cssFile, "utf8");
const css = await purgeCss(fullCss, out.map(([, html]) => html), path.join(dist, "assets"));
const hash = crypto.createHash("sha256").update(css).digest("hex").slice(0, 10);
const href = cssLink[1].replace(/-[\w-]+\.css$/, `-${hash}.css`);
fs.rmSync(cssFile);
fs.writeFileSync(path.join(dist, href), css);
const cssTag = cssLink[0].replace(cssLink[1], href);
for (const [file, html] of out) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html.replace(cssLink[0], cssTag));
}
console.log(`stylesheet: ${(fullCss.length / 1024).toFixed(0)} KB -> ${(css.length / 1024).toFixed(0)} KB (${href})`);

// Every inline script (the theme/gate script in index.html and the entry gate,
// src/gate/gate.html) must be allowed by the Content-Security-Policy in
// vercel.json, which lists each one's sha256. A changed script that isn't
// listed would be blocked on the live site (no gate, no theme), so stop here.
const cspValues = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"))
  .headers.flatMap((h) => h.headers)
  .filter((h) => h.key === "Content-Security-Policy")
  .map((h) => h.value);
const inlineScripts = new Set();
for (const [, html] of out) {
  for (const m of html.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g)) inlineScripts.add(m[1]);
}
for (const s of inlineScripts) {
  const h = `'sha256-${crypto.createHash("sha256").update(s, "utf8").digest("base64")}'`;
  if (cspValues.some((v) => !v.includes(h))) throw new Error(`an inline script is not allowed by the CSP in vercel.json: add ${h} to every script-src`);
}
console.log(`CSP: ${inlineScripts.size} inline scripts, all allowed`);

// Every page's share image must exist: 18 pages once pointed at missing files.
{
  const files = [...out.map(([f, html]) => [f, html])];
  const blogOut = path.join(dist, "blog");
  for (const f of fs.readdirSync(blogOut)) if (f.endsWith(".html") && f !== "index.html") files.push([f, fs.readFileSync(path.join(blogOut, f), "utf8")]);
  const missing = new Set();
  for (const [, html] of files) for (const m of html.matchAll(/https:\/\/www\.arkalegion\.com(\/og\/[^"\s]+)/g)) if (!fs.existsSync(path.join(dist, m[1]))) missing.add(m[1]);
  if (missing.size) throw new Error(`missing share images (add them in scripts/assets/generate-og.py): ${[...missing].join(", ")}`);
}

// sitemap: prerendered routes + static blog articles (dist/blog/<slug>.html)
const blogDir = path.join(dist, "blog");
const blog = fs.existsSync(blogDir) ? fs.readdirSync(blogDir).filter((f) => f.endsWith(".html") && f !== "index.html").sort() : [];
const postMeta = new Map(ssr.POSTS.map((p) => [p.slug, p]));
for (const f of blog) {
  const slug = f.replace(/\.html$/, "");
  if (!postMeta.has(slug)) throw new Error(`blog/${f} is missing from POSTS in src/content/growth.ts`);
}
for (const p of ssr.POSTS) {
  if (!blog.includes(`${p.slug}.html`)) throw new Error(`POSTS entry ${p.slug} has no public/blog/${p.slug}.html`);
}
const urls = [
  ...ssr.ROUTES.filter((r) => !r.noindex).map((r) => ({ loc: ssr.canonical(r.path), ...r.sitemap })),
  ...blog.map((f) => {
    const p = postMeta.get(f.replace(/\.html$/, ""));
    return { loc: `https://www.arkalegion.com/blog/${p.slug}`, lastmod: p.updated, changefreq: "monthly", priority: "0.6" };
  }),
];
const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls
    .map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod ?? today}</lastmod>\n    <changefreq>${u.changefreq ?? "monthly"}</changefreq>\n    <priority>${u.priority ?? "0.5"}</priority>\n  </url>`)
    .join("\n") +
  `\n</urlset>\n`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), xml);

// sanity checks: every page must contain its own title and real markup
for (const meta of ssr.ROUTES) {
  const f = meta.path === "/" ? path.join(dist, "index.html") : path.join(dist, meta.path.slice(1), "index.html");
  const s = fs.readFileSync(f, "utf8");
  if (!s.includes(`<title>${esc(meta.title)}</title>`) || !s.includes("<main")) {
    throw new Error(`prerender check failed for ${meta.path}`);
  }
}
console.log(`prerendered ${count} routes + 404.html; sitemap.xml with ${urls.length} URLs`);
