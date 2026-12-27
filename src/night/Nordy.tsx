/* Nordy: the app's own scenes, wired into the page. */
import { NORDY_POINTS, NORDY_URL } from "../content/builds";
import { Glass } from "./glass";
import { Head, Points } from "./kit";
import { Wire } from "./Wire";

const Scene = ({ n, alt }: { n: string; alt: string }) => (
  <li><picture><source type="image/avif" srcSet={`/media/nordy/${n}-640.avif`} /><img src={`/media/nordy/${n}-640.webp`} alt={alt} width={640} height={1384} loading="lazy" decoding="async" /></picture></li>
);
export function Nordy({ title = "Nordy, on the App Store.", lede = "A habit and focus app for iPhone, told as a Viking saga. We designed and built it.", more = true }: { title?: string; lede?: string; more?: boolean }) {
  return (
    <section className="n-band d" data-sec="" id="nordy" aria-labelledby="nordy-h">
      <div className="n-bg" data-scene=""><Wire jog={[20, 60]} /></div>
      <div className="n-wrap n-band__in">
        <div className="d-copy">
          <img className="d-icon" src="/media/nordy/icon-192.webp" alt="" width={192} height={192} loading="lazy" decoding="async" />
          <Head id="nordy-h" title={title} lede={lede} />
          <div className="n-actions">
            <a className="n-solid n-btn" href={NORDY_URL} target="_blank" rel="noopener">See it on the App Store</a>
            {more && <Glass as="a" className="n-btn" href="/work/nordy">About the build</Glass>}
          </div>
        </div>
        <ul className="d-scenes" aria-label="Scenes from Nordy">
          <Scene n="snow" alt="A snowy forest path between carved pines, from Nordy" />
          <Scene n="fjord" alt="Nordy the Viking sitting on a cliff above a fjord" />
          <Scene n="giant" alt="A longship sailing past a sleeping frost giant, from Nordy" />
        </ul>
        <Points items={NORDY_POINTS} />
      </div>
    </section>
  );
}
