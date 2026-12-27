/* ARKA homepage: the moon, then down into the forest. Copy lives in
   src/home/content.ts and src/content/site.ts; nothing here is a new claim. */
import { ShowreelButton } from "../components/Showreel";
import { HOME_OFFERS, HOME_STEPS, INDUSTRIES } from "../content/site";
import { CLOSING, CONTACT_URL, FAQ, HERO } from "../home/content";
import { Ask } from "./Ask";
import type { SceneName } from "./Drawing";
import { Band, Cards, Close, CTA, Faq, Moon, Page, Path, Points, Sky, Stage } from "./kit";
import { Shots } from "./Shots";
import { Unit } from "./Unit";
import { Wordmark } from "./Wordmark";

const SCENE: SceneName[] = ["chat", "flow", "plan", "site"];

export default function Home() {
  return (
    <Page>
      <section className="n-hero n-dark hh n-hero--moon n-hero--home" aria-labelledby="page-h">
        <Sky /><Moon />
        <div className="n-wrap n-hero__copy">
          <h1 id="page-h">Put AI to work in your business.</h1>
          <p className="n-lede">{HERO.sub}</p>
          <div className="n-actions">
            <a className="lq lq-moon n-btn" href={CONTACT_URL}>{CTA}</a>
            <a className="lq n-btn" href="#ask">Try it now</a>
          </div>
        </div>
      </section>
      <Stage as="h2" scene="street" text="The phone gets answered. The visit gets booked. The follow-up goes out. All while you work." />
      <div id="ask"><Ask /></div>
      <Band title="What we build." id="services" lede="Four ways to put AI to work. Pick one, or combine them.">
        <Cards label="What we build" items={HOME_OFFERS.map((o, i) => ({ t: o.t, d: o.d, href: o.to, scene: SCENE[i] }))} />
      </Band>
      <Unit />
      <Band title="Recent work." id="work" lede="Client sites we designed and built. All of them are live.">
        <Shots />
        <div className="n-work__end">
          <a className="gl n-btn" href="/work">See all work</a>
          <ShowreelButton className="gl n-btn" />
        </div>
      </Band>
      <Band title="Who we build for." fog="home:unit">
        <Points fog items={INDUSTRIES.map((x) => ({ t: x.t, d: x.d, href: x.to }))} />
      </Band>
      <Band title="How it works." id="process" split lede="You see the plan and the price before any work starts.">
        <Path steps={HOME_STEPS} />
      </Band>
      <Band title="Good questions." id="faq" split><Faq items={FAQ} /></Band>
      <Close title={CLOSING.h2} sub={CLOSING.sub} />
      <Wordmark />
    </Page>
  );
}
