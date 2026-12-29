/* ARKA homepage: the moon, then down into the forest. Copy lives in
   src/home/content.ts and src/content/site.ts; nothing here is a new claim. */
import { useEffect, useState } from "react";
import { ShowreelButton } from "../components/Showreel";
import { HOME_OFFERS, HOME_STEPS, INDUSTRIES } from "../content/site";
import { CLOSING, CONTACT_URL, FAQ, HERO } from "../home/content";
import { Ask } from "./Ask";
import { Circuit } from "./Circuit";
import type { SceneName } from "./Drawing";
import { Estimator } from "./Estimator";
import { Glass } from "./glass";
import { Band, Cards, Close, CTA, Faq, Moon, Page, Path, Points, Sky, Stage } from "./kit";
import { APPS } from "../content/builds";
import { AppBand, CaspianForest } from "./AppBand";
import { Shots } from "./Shots";
import { Unit } from "./Unit";
import { Wire } from "./Wire";
import { Wordmark } from "./Wordmark";

const SCENE: SceneName[] = ["chat", "flow", "plan", "site"];

/** ARKA's own coordinates and clock, set into the frame. */
function Place() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const read = () => setTime(new Date().toLocaleTimeString("en-CA", { timeZone: "America/Toronto", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }));
    read();
    const t = window.setInterval(read, 20000);
    return () => window.clearInterval(t);
  }, []);
  return <><span className="w-txt w-txt--l" aria-hidden="true">43.65 N, 79.38 W</span><span className="w-txt w-txt--r" aria-hidden="true">Toronto {time}</span></>;
}

export default function Home() {
  return (
    <Page>
      <section className="n-hero n-dark hh n-hero--moon n-hero--home" data-sec="" aria-labelledby="page-h">
        <div className="n-bg" data-scene=""><Sky /><Moon /><Wire top jog={[40, 84]} /></div>
        <Place />
        <div className="n-wrap n-hero__copy">
          <h1 id="page-h">Put AI to work in your business.</h1>
          <p className="n-lede">{HERO.sub}</p>
          <div className="n-actions">
            <a className="n-solid n-btn" href={CONTACT_URL}>{CTA}</a>
            <Glass as="a" className="n-btn" href="#estimate">Get an estimate</Glass>
          </div>
        </div>
      </section>
      <Stage as="h2" scene="street" text="The phone gets answered. The visit gets booked. The follow-up goes out. All while you work." />
      <div id="ask"><Ask /></div>
      <Band title="What we build." id="services" fog="home:build" cross={52} lede="Four ways to put AI to work. Pick one, or combine them.">
        <Cards label="What we build" items={HOME_OFFERS.map((o, i) => ({ t: o.t, d: o.d, href: o.to, scene: SCENE[i] }))} />
      </Band>
      <Unit />
      <Band title="Recent work." id="work" lede="Client sites we designed and built. All of them are live.">
        <Shots />
        <div className="n-work__end">
          <a className="gx-flat" href="/work">See all work</a>
          <ShowreelButton className="gx-flat" />
        </div>
      </Band>
      <Circuit />
      {APPS.filter((a) => a.url).map((a) => <AppBand key={a.slug} app={a} />)}
      <CaspianForest>{APPS.filter((a) => !a.url).map((a) => <AppBand key={a.slug} app={a} />)}</CaspianForest>
      <Band title="Who we build for." fog="home:fog" cross={64}>
        <Points fog items={INDUSTRIES.map((x) => ({ t: x.t, d: x.d, href: x.to }))} />
      </Band>
      <Estimator photo="home:faq" />
      <Band title="How it works." id="process" split lede="You see the plan and the price before any work starts.">
        <Path steps={HOME_STEPS} />
      </Band>
      <Band title="Good questions." id="faq" split fog="home:mist" cross={48}><Faq items={FAQ} /></Band>
      <Close title={CLOSING.h2} sub={CLOSING.sub} />
      <Wordmark />
    </Page>
  );
}
