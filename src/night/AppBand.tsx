/* The apps we built, all in one layout: Nordy, Caspian CRM and Caspian Quote.
   An app with a store link opens the store. A private one asks for a demo. */
import type { ReactNode } from "react";
import type { AppShow } from "../content/builds";
import { Glass } from "./glass";
import { Head, Points } from "./kit";
import { Wire } from "./Wire";

/** The misty forest of the Caspian apps. The page's own colour turns into fog, pines rise out of it,
    and the forest stays behind the apps until the fog closes again. Styles: night.css, "The forest". */
export function CaspianForest({ children }: { children: ReactNode }) {
  return (
    <div className="fw" data-sec="">
      <div className="fw__bg" data-lazy="" aria-hidden="true">
        <div className="fw__view"><i className="fw-far" /><i className="fw-mist" /></div>
        <i className="fw__in" />
        <div className="fw__view"><i className="fw-near" /><i className="fw-mist fw-low" /><i className="fw-soft" /></div>
        <i className="fw__in fw__top" /><i className="fw__out" />
      </div>
      {children}
    </div>
  );
}

export function AppBand({ app, page = false }: { app: AppShow; page?: boolean }) {
  const dir = `/media/${app.slug}`;
  return (
    <section className="n-band d" data-sec="" id={app.slug} aria-labelledby={`${app.slug}-h`}>
      <div className="n-bg" data-scene=""><Wire jog={[20, 60]} /></div>
      <div className="n-wrap n-band__in">
        <div className="d-copy">
          <img className="d-icon" src={`${dir}/icon-192.webp`} alt="" width={192} height={192} loading="lazy" decoding="async" />
          <Head id={`${app.slug}-h`} title={page ? app.pageTitle : app.title} lede={page ? app.pageLede : app.lede} />
          <div className="n-actions">
            {app.url
              ? <a className="n-solid n-btn" href={app.url} target="_blank" rel="noopener">See it on the App Store</a>
              : <a className="n-solid n-btn" href={`/contact?demo=${app.slug}#form-h`}>Request a demo</a>}
            {!page && <Glass as="a" className="n-btn" href={`/work/${app.slug}`}>About the build</Glass>}
          </div>
        </div>
        <ul className={`d-scenes${app.url ? "" : " is-ui"}`} aria-label={`Scenes from ${app.name}`}>
          {app.scenes.map((s) => (
            <li key={s.n}><picture><source type="image/avif" srcSet={`${dir}/${s.n}-640.avif`} /><img src={`${dir}/${s.n}-640.webp`} alt={s.alt} width={640} height={1384} loading="lazy" decoding="async" /></picture></li>
          ))}
        </ul>
        <Points items={app.points} />
      </div>
    </section>
  );
}
