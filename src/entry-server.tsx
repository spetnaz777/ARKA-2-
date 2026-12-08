import { renderToString } from "react-dom/server";
import App, { loadAllRoutes } from "./App";

export { ROUTES, NOT_FOUND, canonical } from "./lib/seo";
export { POSTS } from "./content/growth";

/** Load every route chunk before rendering (route code is split per chunk). */
export const prepare = loadAllRoutes;

export function render(url: string) {
  return renderToString(<App url={url} />);
}
