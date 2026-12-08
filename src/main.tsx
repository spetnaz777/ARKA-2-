import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App, { loadRoute } from "./App";
import { normalize } from "./lib/router";
import "./index.css";
import "./polish.css";
import "./mobile.css";
import "./redesign.css";
import "./clarity.css";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App url={window.location.pathname} />
  </StrictMode>
);

// Every route ships prerendered HTML; hydrate it. Fall back to a fresh render
// if the page was served without markup (e.g. the dev server). The page's own
// route chunk is loaded first (it is modulepreloaded from the HTML), so the
// first render matches the markup.
const start = () => {
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
};
loadRoute(normalize(window.location.pathname)).then(start, start);
