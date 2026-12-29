/* Real client sites, each filling the screen in turn. The capture browses
   itself as you scroll. */
import { PROJECTS } from "../content/site";

export function Shot({ slug, name, sub, href, external, alt = "" }: { slug: string; name: string; sub: string; href: string; external?: boolean; alt?: string }) {
  const b = `/media/sites/${slug}`;
  return (
    <a className="n-shot" href={href} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
      <picture>
        <source media="(max-width: 599px)" type="image/avif" srcSet={`${b}-mobile-780.avif`} width={780} height={1688} />
        <source media="(max-width: 599px)" srcSet={`${b}-mobile-780.webp`} width={780} height={1688} />
        <source type="image/avif" srcSet={`${b}-tall-800.avif 800w, ${b}-tall-1440.avif 1440w, ${b}-tall-2160.avif 2160w`} sizes="(max-width: 1360px) 94vw, (max-width: 1800px) 1264px, 58vw" />
        <img src={`${b}-tall-1440.webp`} alt={alt} width={1440} height={2600} loading="lazy" decoding="async" />
      </picture>
      <span className="lq lq-thick n-shot__c"><span><b>{name}</b><small>{sub}</small></span>
        <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
      </span>
    </a>
  );
}
export function Shots() {
  return (
    <ol className="n-stack">
      {PROJECTS.map((p, i) => <li key={p.slug} style={{ ["--i" as string]: i }}><Shot slug={p.slug} name={p.name} sub={p.sector} href={`/work/${p.slug}`} /></li>)}
    </ol>
  );
}
