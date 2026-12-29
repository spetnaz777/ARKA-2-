import { BUILDS, NORDY_URL } from "../content/builds";
import { PROJECTS, SERVICES, SITE } from "../content/site";
import { FAQ as HOME_FAQ } from "../home/content";
import { HOME_FAQ as SITE_FAQ, HOME_STEPS } from "../content/site";
import { aboutFaq, caseFaq, contactFaq, stepFaq, workFaq } from "../hx/faqsets";

/* trims a description to 158 characters at a word boundary */
const clamp = (d: string, n = 158) => (d.length <= n ? d : d.slice(0, d.lastIndexOf(" ", n - 1)).replace(/[,;:\s]+$/, "") + ".");

const STEP_SEO = [
  { slug: "free-strategy-call", n: "1", ...HOME_STEPS[0] },
  { slug: "plan-and-quote", n: "2", ...HOME_STEPS[1] },
  { slug: "build-and-launch", n: "3", ...HOME_STEPS[2] },
  { slug: "support-and-improve", n: "4", ...HOME_STEPS[3] },
];
/* everything shown on /faq, de-duplicated by question */
const FAQ_ALL = [...HOME_FAQ, ...SITE_FAQ, ...SERVICES.flatMap((s) => s.faq)].filter((f, i, a) => a.findIndex((x) => x.q === f.q) === i);
import { GTA_AREAS, LOCAL_PAGES, POSTS } from "../content/growth";

export type Meta = {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
  /** Absolute URL of the 1200×630 social card for this route. */
  ogImage?: string;
  ogImageAlt?: string;
  ogType?: "website" | "article";
  jsonLd?: object[];
  /** Critical images to preload for this route (emitted by the prerenderer). */
  preload?: { href?: string; srcset?: string; sizes?: string; type: string; media?: string }[];
  sitemap?: { priority: string; changefreq: string; lastmod?: string };
};

/* Bump when a page's content materially changes (drives sitemap <lastmod>). */
const UPDATED = "2026-12-27";

const ORG_ID = `${SITE.url}/#organization`;
const SITE_ID = `${SITE.url}/#website`;
const og = (name: string) => `${SITE.url}/og/${name}.jpg`;
const abs = (path: string) => SITE.url + (path === "/" ? "/" : path);


const AREA_SERVED = [
  ...GTA_AREAS.map((name) => ({ "@type": "City", name, containedInPlace: { "@type": "AdministrativeArea", name: "Ontario" } })),
  { "@type": "AdministrativeArea", name: "Greater Toronto Area" },
  { "@type": "Country", name: "Canada" },
];

/* Organization: verified facts only (name, site, logo, email, GTA base,
   services). No street address, reviews or sameAs: none are
   published/verified yet. */
export const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: "ARKA",
  /* other names people use, plus a line that separates ARKA from similarly
     named companies (Arka Softwares and others) for search and AI answers */
  alternateName: ["ARKA Legion", "Arkalegion", "ARKA AI Consulting"],
  disambiguatingDescription: "AI consulting and automation studio in the Greater Toronto Area, Canada, at arkalegion.com. Not affiliated with other companies named Arka.",
  url: `${SITE.url}/`,
  logo: { "@type": "ImageObject", url: `${SITE.url}/arka-logo.svg`, width: 400, height: 400 },
  image: og("home"),
  email: SITE.email,
  telephone: SITE.phoneE164,
  slogan: SITE.positioning,
  description:
    "ARKA is a founder-led AI consulting company based in the Greater Toronto Area, Canada. It helps small and growing businesses find where AI pays off, then designs, builds and integrates it: AI strategy, automation, chatbots and agents, plus the websites, software and marketing systems they run on. Clients worldwide.",
  address: { "@type": "PostalAddress", addressLocality: "Toronto", addressRegion: "ON", addressCountry: "CA" },
  areaServed: AREA_SERVED,
  contactPoint: { "@type": "ContactPoint", telephone: SITE.phoneE164, email: SITE.email, contactType: "sales", availableLanguage: ["English"], areaServed: "Worldwide" },
  knowsAbout: [
    "AI consulting",
    "AI strategy",
    "AI implementation",
    "AI agents",
    "AI automation",
    "AI chatbots",
    "Lead follow-up automation",
    "Web development",
    "Custom software development",
    "Technical SEO",
    "Digital marketing",
    "Marketing automation",
    "Technology consulting",
    "Cybersecurity",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "ARKA services",
    itemListElement: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, url: `${SITE.url}/services/${s.slug}` },
    })),
  },
};

const WEBSITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": SITE_ID,
  name: "ARKA",
  alternateName: ["ARKA Legion", "arkalegion.com"],
  url: `${SITE.url}/`,
  description: "AI consulting company in the Greater Toronto Area.",
  publisher: { "@id": ORG_ID },
  inLanguage: "en-CA",
};

const crumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});

const webPage = (type: string, path: string, name: string, description: string, image: string, extra: object = {}) => ({
  "@context": "https://schema.org",
  "@type": type,
  "@id": `${abs(path)}#webpage`,
  url: abs(path),
  name,
  description,
  isPartOf: { "@id": SITE_ID },
  about: { "@id": ORG_ID },
  primaryImageOfPage: { "@type": "ImageObject", url: image, width: 1200, height: 630 },
  inLanguage: "en-CA",
  dateModified: UPDATED,
  ...extra,
});

const faqPage = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

const page = (
  path: string,
  title: string,
  description: string,
  image: string,
  opts: { type?: string; crumbs?: [string, string][]; extra?: object[]; preload?: Meta["preload"]; sitemap: Meta["sitemap"]; alt?: string },
): Meta => ({
  path,
  title,
  description,
  ogImage: image,
  ogImageAlt: opts.alt ?? title,
  preload: opts.preload,
  jsonLd: [
    webPage(opts.type ?? "WebPage", path, title, description, image),
    ...(opts.extra ?? []),
    ...(opts.crumbs ? [crumbs(opts.crumbs)] : []),
  ],
  sitemap: { lastmod: UPDATED, ...opts.sitemap! },
});

export const ROUTES: Meta[] = [
  {
    path: "/",
    title: "ARKA — AI Consulting & Automation · Toronto",
    description:
      "ARKA helps Toronto and GTA businesses put AI to work: AI receptionists, workflow automation, AI strategy and mobile-first websites. Free strategy call.",
    ogImage: og("home"),
    ogImageAlt: "ARKA — AI Consulting",
    jsonLd: [ORGANIZATION, WEBSITE, webPage("WebPage", "/", "ARKA — AI Consulting & Automation · Toronto", "ARKA helps small and growing businesses answer every lead, cut the busywork and grow, with AI chatbots, automation, AI strategy and the websites they run on.", og("home"), { speakable: { "@type": "SpeakableSpecification", cssSelector: [".hh__sub", ".hfaq details p"] } }), faqPage(HOME_FAQ)],
    sitemap: { priority: "1.0", changefreq: "monthly", lastmod: UPDATED },
  },
  page(
    "/services",
    "AI Consulting Services: Strategy & Automation | ARKA",
    "AI consulting from a GTA company, delivered as one system: AI strategy, automation, the web and software it runs on, and growth marketing.",
    og("services"),
    {
      type: "CollectionPage",
      crumbs: [["Home", "/"], ["Services", "/services"]],
      extra: [
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: SERVICES.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: `${SITE.url}/services/${s.slug}` })),
        },
      ],
      sitemap: { priority: "0.9", changefreq: "monthly" },
    },
  ),
  ...SERVICES.map<Meta>((s) =>
    page(`/services/${s.slug}`, s.metaTitle, s.metaDesc, og(`service-${s.slug}`), {
      crumbs: [["Home", "/"], ["Services", "/services"], [s.name, `/services/${s.slug}`]],
      extra: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${SITE.url}/services/${s.slug}#service`,
          name: s.name,
          serviceType: s.name,
          description: s.intro,
          provider: { "@id": ORG_ID },
          areaServed: AREA_SERVED,
          url: `${SITE.url}/services/${s.slug}`,
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${s.name} capabilities`,
            itemListElement: s.capabilities.map((c) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: c.t, description: c.d } })),
          },
        },
        faqPage(s.faq),
      ],
      sitemap: { priority: "0.9", changefreq: "monthly" },
    }),
  ),
  ...LOCAL_PAGES.map<Meta>((l) => {
    const svc = SERVICES.find((s) => s.slug === l.service)!;
    return page(`/${l.slug}`, l.metaTitle, l.metaDesc, og(`local-${l.slug}`), {
      crumbs: [["Home", "/"], ["Services", "/services"], [svc.name, `/services/${svc.slug}`], [l.short, `/${l.slug}`]],
      extra: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: l.metaTitle.replace(/ \| ARKA$/, ""),
          serviceType: svc.name,
          description: l.intro,
          provider: { "@id": ORG_ID },
          areaServed: AREA_SERVED,
          url: abs(`/${l.slug}`),
          isRelatedTo: { "@id": `${SITE.url}/services/${svc.slug}#service` },
        },
        faqPage(l.faq),
      ],
      sitemap: { priority: "0.8", changefreq: "monthly" },
    });
  }),
  page(
    "/work",
    "Work: Websites & Platforms Built in the GTA | ARKA",
    "Selected websites and digital platforms ARKA has designed and built for real businesses in Toronto, the GTA and Ontario, with live links and case studies.",
    og("work"),
    {
      type: "CollectionPage",
      crumbs: [["Home", "/"], ["Work", "/work"]],
      extra: [
        faqPage(workFaq()),
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: [...PROJECTS, ...BUILDS.map((b) => ({ slug: b.slug, name: b.short }))].map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: `${SITE.url}/work/${p.slug}` })),
        },
      ],
      sitemap: { priority: "0.8", changefreq: "monthly" },
    },
  ),
  ...BUILDS.map<Meta>((b) =>
    page(`/work/${b.slug}`, b.metaTitle, b.metaDesc, og("work"), {
      crumbs: [["Home", "/"], ["Work", "/work"], [b.short, `/work/${b.slug}`]],
      extra: [
        b.slug === "nordy"
          ? { "@context": "https://schema.org", "@type": "MobileApplication", name: "Nordy", operatingSystem: "iOS", applicationCategory: "ProductivityApplication", description: b.metaDesc, url: NORDY_URL, creator: { "@id": ORG_ID } }
          : b.slug.startsWith("caspian")
          ? { "@context": "https://schema.org", "@type": "SoftwareApplication", name: b.short, operatingSystem: b.slug === "caspian-crm" ? "iOS, Web" : "iOS", applicationCategory: "BusinessApplication", description: b.metaDesc, url: `${SITE.url}/work/${b.slug}`, creator: { "@id": ORG_ID } }
          : { "@context": "https://schema.org", "@type": "CreativeWork", name: b.short, headline: b.name, description: b.metaDesc, creator: { "@id": ORG_ID }, keywords: "n8n, AI automation, lead generation, email automation", url: `${SITE.url}/work/${b.slug}`, inLanguage: "en-CA" },
      ],
      sitemap: { priority: "0.7", changefreq: "monthly" },
    }),
  ),
  ...PROJECTS.map<Meta>((p) => {
    const title = `${p.name}: ${p.category} Case Study | ARKA`;
    const desc = clamp(`${p.name} case study: ${p.summary} ${p.category} for ${p.sector.toLowerCase()} in ${p.location}, designed and built by ARKA.`);
    return page(`/work/${p.slug}`, title.length <= 60 ? title : `${p.name} Case Study | ARKA`, desc, og(`work-${p.slug}`), {
      crumbs: [["Home", "/"], ["Work", "/work"], [p.name, `/work/${p.slug}`]],
      extra: [
        {
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          "@id": `${SITE.url}/work/${p.slug}#work`,
          name: `${p.name} website`,
          headline: `${p.name} — ${p.category}`,
          description: p.overview,
          genre: p.category,
          creator: { "@id": ORG_ID },
          about: { "@type": "Organization", name: p.name, url: p.url, description: p.sector },
          url: p.url,
          mainEntityOfPage: `${SITE.url}/work/${p.slug}`,
          keywords: p.scope.join(", "),
          inLanguage: "en-CA",
        },
        faqPage(caseFaq(p.slug)),
      ],
      sitemap: { priority: "0.6", changefreq: "yearly" },
    });
  }),
  page(
    "/blog",
    "Journal: Guides on AI, Web & Digital Growth | ARKA",
    "Practical guides on AI automation, chatbots, websites, custom software and digital marketing for growing businesses, from ARKA, a GTA studio.",
    og("blog"),
    {
      type: "CollectionPage",
      crumbs: [["Home", "/"], ["Journal", "/blog"]],
      extra: [
        {
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `${SITE.url}/blog#blog`,
          name: "The ARKA Journal",
          url: `${SITE.url}/blog`,
          publisher: { "@id": ORG_ID },
          inLanguage: "en-CA",
          blogPost: POSTS.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: `${SITE.url}/blog/${p.slug}`,
            datePublished: p.published,
            dateModified: p.updated,
          })),
        },
      ],
      sitemap: { priority: "0.7", changefreq: "weekly" },
    },
  ),
  page(
    "/about",
    "About ARKA: Founder-Led AI Consulting Company in the GTA",
    "ARKA is a founder-led AI consulting company. We help businesses plan, build and adopt AI. Based in the Greater Toronto Area, working worldwide.",
    og("about"),
    { type: "AboutPage", crumbs: [["Home", "/"], ["About", "/about"]], extra: [faqPage(aboutFaq())], sitemap: { priority: "0.7", changefreq: "yearly" } },
  ),
  page(
    "/contact",
    "Contact ARKA: Book a Free AI Strategy Call",
    "Tell ARKA where you want AI to help. Free AI strategy call, a clear scope and a quote, from AI consulting and automation to the software around it.",
    og("contact"),
    { type: "ContactPage", crumbs: [["Home", "/"], ["Contact", "/contact"]], extra: [faqPage(contactFaq())], sitemap: { priority: "0.8", changefreq: "yearly" } },
  ),
  page("/process", "How It Works: ARKA's 4-Step AI Project Process", "From a free strategy call to a written plan and quote, a tested build and ongoing support. How ARKA delivers AI, automation and websites.", og("home"), {
    crumbs: [["Home", "/"], ["Process", "/process"]],
    extra: [faqPage(SITE_FAQ)],
    sitemap: { priority: "0.7", changefreq: "monthly" },
  }),
  ...STEP_SEO.map((s) =>
    page(`/process/${s.slug}`, `${s.t}: Step ${s.n} of ARKA's Process`, clamp(`Step ${s.n} of 4: ${s.d} How ARKA delivers AI and automation projects in Toronto.`), og("home"), {
      crumbs: [["Home", "/"], ["Process", "/process"], [s.t, `/process/${s.slug}`]],
      extra: [faqPage(stepFaq(s.slug))],
      sitemap: { priority: "0.6", changefreq: "monthly" },
    }),
  ),
  page("/faq", "ARKA FAQ: AI Consulting, Automation & Websites", "Plain answers about cost, timing, tools and ownership, plus questions about each ARKA service: AI solutions, web development, marketing and consulting.", og("home"), {
    crumbs: [["Home", "/"], ["FAQ", "/faq"]],
    extra: [faqPage(FAQ_ALL)],
    sitemap: { priority: "0.7", changefreq: "monthly" },
  }),
  page("/privacy", "Privacy Policy | ARKA AI Consulting", "What ARKA collects through this website, why, who processes it, how long it is kept, and how to see, correct or delete your information.", og("home"), {
    crumbs: [["Home", "/"], ["Privacy", "/privacy"]],
    sitemap: { priority: "0.2", changefreq: "yearly" },
  }),
  page("/terms", "Terms of Use | ARKA AI Consulting", "Terms for using the ARKA website: acceptable use, no-advice notice, intellectual property, external links, liability and governing law.", og("home"), {
    crumbs: [["Home", "/"], ["Terms", "/terms"]],
    sitemap: { priority: "0.2", changefreq: "yearly" },
  }),
];

export const NOT_FOUND: Meta = {
  path: "/404",
  title: "Page Not Found | ARKA",
  description: "The page you were looking for doesn't exist.",
  ogImage: og("home"),
  noindex: true,
};

export const metaFor = (path: string) => ROUTES.find((r) => r.path === path) ?? NOT_FOUND;
export const canonical = (path: string) => SITE.url + (path === "/" ? "/" : path);
