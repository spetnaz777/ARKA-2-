import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";

/* `vite preview` normally falls back to index.html for every path. Make it
   behave like the Vercel deployment instead: serve each prerendered
   <route>/index.html, and the real 404.html (with a 404 status) otherwise. */
function vercelLikePreview(): Plugin {
  return {
    name: "arka-vercel-like-preview",
    configurePreviewServer(server) {
      const dist = path.resolve(__dirname, "dist");
      server.middlewares.use((req, res, next) => {
        const url = (req.url ?? "/").split("?")[0];
        if (path.extname(url)) return next();
        const clean = url.replace(/\/+$/, "") || "/";
        const file = path.join(dist, clean, "index.html");
        if (fs.existsSync(file)) {
          req.url = (clean === "/" ? "" : clean) + "/index.html";
          return next();
        }
        if (fs.existsSync(path.join(dist, clean + ".html"))) {
          req.url = clean + ".html"; // cleanUrls, e.g. /blog/<slug>
          return next();
        }
        if (url.startsWith("/api/")) return next();
        res.statusCode = 404;
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(fs.readFileSync(path.join(dist, "404.html")));
      });
    },
  };
}

/* The entry gate (src/gate/gate.html) is plain HTML, CSS and a few lines of
   script, written straight after <body> on every page. The site stylesheet
   link moves to just below it: a stylesheet in the body only holds back what
   comes after it, so the gate paints from its own inline styles as soon as the
   HTML lands, while the page underneath waits for its styles as before.
   (Its inline script must be allowed in vercel.json's CSP; the prerender
   checks every inline script's hash, see scripts/prerender.mjs.) */
function arkaGate(): Plugin {
  const file = path.resolve(__dirname, "src/gate/gate.html");
  return {
    name: "arka-gate",
    transformIndexHtml: {
      order: "post",
      handler(html) {
        const gate = fs.readFileSync(file, "utf8").trim();
        const css = html.match(/<link rel="stylesheet"[^>]*>/);
        let out = html.replace("<body>", () => `<body>\n    ${gate}`);
        if (css) out = out.replace(css[0], () => "").replace(gate, () => `${gate}\n    ${css[0]}`);
        return out;
      },
    },
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss(), vercelLikePreview(), arkaGate()],
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  build: {
    target: "es2020",
    cssCodeSplit: false,
    copyPublicDir: !isSsrBuild,
    manifest: !isSsrBuild, // read by scripts/prerender.mjs for the route chunks
    // the landing-page and article copy (~190 KB) is only used by inner pages:
    // keep it in its own chunk so the homepage never downloads it
    rollupOptions: isSsrBuild ? undefined : { output: { manualChunks: (id: string) => (/[\\/]src[\\/]content[\\/]growth\.ts$/.test(id) ? "growth" : undefined) } },
  },
}));
