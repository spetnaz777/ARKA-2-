/* Centralised site content. Every claim here is drawn from ARKA's existing
   site copy, brand knowledge base or services playbook. No invented metrics,
   clients, testimonials, addresses or social accounts. */

export const SITE = {
  name: "ARKA",
  url: "https://www.arkalegion.com",
  email: "arka.secops@gmail.com",
  phone: "(437) 242-7471",
  phoneHref: "tel:+14372427471",
  phoneE164: "+14372427471",
  location: "Greater Toronto Area, Canada",
  locationShort: "GTA-Based · Worldwide",
  positioning: "AI Consulting",
  cta: "Let's Build What's Next.",
};

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
];

export type ServiceIconName = "chip" | "code" | "bars" | "layers";

export type Service = {
  slug: string;
  n: string;
  short: string; // card title
  name: string; // page title
  icon: ServiceIconName;
  card: string;
  graphic: "ai" | "web" | "marketing" | "consulting";
  heroTitle: [string, string]; // second part italic
  intro: string;
  metaTitle: string;
  metaDesc: string;
  problems: { t: string; d: string }[];
  solution: { lead: string; points: string[] };
  capabilities: { t: string; d: string }[];
  useCases: { t: string; d: string }[];
  workflow: { t: string; d: string }[];
  exampleSlugs: string[];
  faq: { q: string; a: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: "ai-solutions",
    n: "01",
    short: "AI Consulting",
    name: "AI Consulting & Solutions",
    icon: "chip",
    card: "AI strategy, automation and custom AI systems, built into how you work.",
    graphic: "ai",
    heroTitle: ["AI systems that do", "the repetitive work."],
    intro:
      "Custom AI tools, automation and integrations built around your workflows: lead follow-up, customer enquiries, scheduling, CRM syncing and the manual work in between.",
    metaTitle: "AI Consulting, Automation & Custom AI Tools | ARKA",
    metaDesc:
      "Custom AI automation, AI chatbots, lead follow-up and internal AI tools, integrated with the software you already run. GTA-based studio, clients worldwide.",
    problems: [
      { t: "Leads go cold", d: "Enquiries arrive after hours or during busy periods and wait too long for a reply." },
      { t: "Manual busywork", d: "Your team copies data between tools, chases follow-ups and rebuilds the same reports every week." },
      { t: "Disconnected tools", d: "CRM, inbox, calendar and billing each hold part of the picture, and none of them talk to each other." },
      { t: "AI without a plan", d: "You know AI could help, but nothing has been implemented in a way that actually saves time." },
    ],
    solution: {
      lead: "We map the workflows that cost you the most time, then build AI systems that run them end to end, connected to the tools you already use.",
      points: [
        "Built from scratch around your process, not a recycled template",
        "Large language models (Claude, OpenAI) wired into real business logic",
        "Workflow automation with tools such as Make.com, n8n and custom API code",
        "You own the code, workflows and integrations we deliver",
      ],
    },
    capabilities: [
      { t: "AI Automation", d: "End-to-end workflows for lead follow-up, scheduling, CRM syncing and repetitive back-office tasks." },
      { t: "AI Chatbots & Assistants", d: "Assistants trained on your business that answer questions, qualify leads and book meetings on your site or CRM." },
      { t: "AI Lead Generation", d: "Systems that find, qualify and nurture prospects against criteria you define, then route them to your calendar or CRM." },
      { t: "AI Customer Service", d: "Instant responses to website enquiries and messages so first contact never waits for office hours." },
      { t: "AI Applications & Internal Tools", d: "Custom AI apps, dashboards and document tools built on your own workflows and data." },
      { t: "Integrations", d: "Connections between CRMs, inboxes, calendars, spreadsheets and any tool with a REST API or webhook." },
    ],
    useCases: [
      { t: "Lead intake & follow-up", d: "A form submission is captured, enriched, replied to and logged in your CRM without anyone touching it." },
      { t: "Website assistant", d: "Visitors get accurate answers about your services, pricing approach and availability, with a hand-off to a human." },
      { t: "Proposal & document drafting", d: "AI drafts quotes, proposals and documents from your templates and notes for review." },
      { t: "Reporting", d: "Recurring reports are compiled from your tools automatically instead of by hand." },
    ],
    workflow: [
      { t: "Discover", d: "Map your workflows and find the highest-value automation." },
      { t: "Build", d: "Design the system, connect your tools and test with real cases." },
      { t: "Launch", d: "Go live with monitoring and a clear hand-over." },
      { t: "Refine", d: "Review performance and extend what works." },
    ],
    exampleSlugs: [],
    faq: [
      { q: "Do I need technical knowledge to work with ARKA?", a: "No. You explain the bottlenecks and the goal in plain terms; we handle everything technical." },
      { q: "Which tools can you integrate with?", a: "Most CRMs, inboxes, calendars and spreadsheets, plus any service with a REST API or webhook. We confirm specifics during scoping." },
      { q: "Who owns the systems you build?", a: "You do. Code, workflows and integrations are transferred to you." },
      { q: "How is pricing set?", a: "Every build is scoped and quoted per project after a free strategy call. There is no public price list." },
      { q: "Can you build an AI chatbot for a small business?", a: "Yes. We build assistants trained on your services, policies and FAQs that answer questions, qualify leads and book meetings, with a hand-off to a person for anything complex or sensitive." },
      { q: "Do you work with businesses in Toronto and the GTA?", a: "Yes. ARKA is based in the Greater Toronto Area and works with businesses across Toronto, Mississauga, Vaughan, Markham and the rest of the GTA, as well as clients worldwide." },
    ],
  },
  {
    slug: "web-development",
    n: "02",
    short: "Web Development",
    name: "Web & Software Development",
    icon: "code",
    card: "High-performance websites and digital platforms.",
    graphic: "web",
    heroTitle: ["Websites and platforms", "built to perform."],
    intro:
      "Custom websites, web applications and digital platforms: fast, mobile-first, accessible and structured for search, with the integrations your business runs on.",
    metaTitle: "Web & Software Development: Custom Sites & Apps | ARKA",
    metaDesc:
      "Custom websites, web apps and software: mobile-first, fast, accessible and built for search on modern frameworks. Founder-led studio in the GTA.",
    problems: [
      { t: "Slow, dated sites", d: "Template sites that load slowly on phones and do not reflect the quality of the business behind them." },
      { t: "Invisible in search", d: "Pages without proper structure, metadata or sitemaps that search engines struggle to index." },
      { t: "Dead-end forms", d: "Contact forms that drop enquiries or never reach the right inbox." },
      { t: "No room to grow", d: "Platforms that can't take new pages, features or integrations without a rebuild." },
    ],
    solution: {
      lead: "We design and build each site from scratch with a modern stack, tuned for speed, accessibility and search from the first commit.",
      points: [
        "Custom design, no templates",
        "Modern frameworks such as React and Next.js, deployed on Vercel",
        "Technical SEO foundations: metadata, structured data, sitemaps, prerendering",
        "Forms, booking and CRM integrations that actually deliver",
      ],
    },
    capabilities: [
      { t: "Marketing Websites", d: "Conversion-focused business sites with clear service pages and calls to action." },
      { t: "Web Applications", d: "Custom web apps, portals and internal tools built around your workflows." },
      { t: "Technical SEO", d: "Clean URLs, per-page metadata, schema markup, sitemaps and prerendered HTML." },
      { t: "Performance & Accessibility", d: "Mobile-first builds with optimised assets, keyboard support and readable contrast." },
      { t: "Integrations", d: "Forms, email delivery, booking, payments and CRM connections." },
      { t: "AI-Enhanced Features", d: "Chat assistants, lead capture and automation wired into the site from launch." },
    ],
    useCases: [
      { t: "Service business site", d: "A local or regional business that needs credibility, clear services and enquiries that convert." },
      { t: "Professional profile", d: "A personal brand site for a practitioner or agent, built around trust and contact." },
      { t: "Clinic or practice", d: "Service, practitioner and location pages structured for patients and search." },
      { t: "Internal platform", d: "A custom tool or dashboard that replaces spreadsheets and manual processes." },
    ],
    workflow: [
      { t: "Discover", d: "Goals, audience, pages and content." },
      { t: "Design", d: "Layout, visual system and key journeys." },
      { t: "Develop", d: "Build, integrate and test across devices." },
      { t: "Launch", d: "Deploy, submit for indexing and monitor." },
    ],
    exampleSlugs: ["royal-caspian", "healexa-clinic", "mehri-noshad", "six-side-marketing", "noctavius-aviation"],
    faq: [
      { q: "Do you use templates?", a: "No. Each site is designed and built for the business it represents." },
      { q: "Will my site be optimised for search?", a: "Every build ships with technical SEO foundations: unique titles and descriptions, canonical URLs, structured data and a sitemap." },
      { q: "Can you work with my existing domain and email?", a: "Yes. We connect your existing domain and leave email and DNS records you rely on intact." },
      { q: "Can the site grow later?", a: "Yes. Sites are built on modern, component-based frameworks so new pages and features can be added without a rebuild." },
      { q: "Do you build custom software and web apps, not just websites?", a: "Yes. We build web applications, internal tools, client portals and integrations as well as marketing websites." },
      { q: "Are your websites accessible?", a: "Yes. We build to WCAG 2.0 Level AA practices, the standard Ontario's AODA references for websites: keyboard support, readable contrast, real headings and labelled forms." },
    ],
  },
  {
    slug: "digital-marketing",
    n: "03",
    short: "Digital Marketing",
    name: "Digital Marketing",
    icon: "bars",
    card: "Data-driven campaigns, content and brand growth.",
    graphic: "marketing",
    heroTitle: ["Marketing that compounds", "into growth."],
    intro:
      "Content, social, paid campaigns and marketing automation, planned around data and connected to the systems that capture and follow up every lead.",
    metaTitle: "Digital Marketing: Content, Ads & Automation | ARKA",
    metaDesc:
      "Content, social, paid ads, SEO and AI marketing automation connected to your CRM, so every lead gets followed up. GTA-based, working worldwide.",
    problems: [
      { t: "Inconsistent content", d: "Posting happens when there is time, so the brand disappears for weeks." },
      { t: "Ads without tracking", d: "Spend goes out but nobody can say which campaigns produced enquiries." },
      { t: "Leads without follow-up", d: "Campaigns generate interest that is never nurtured into a conversation." },
      { t: "Few reviews", d: "Happy customers rarely leave reviews unless someone asks at the right moment." },
    ],
    solution: {
      lead: "We connect content, campaigns and automation into one system, so every channel feeds a follow-up process you can measure.",
      points: [
        "Content and social planned around a consistent brand voice",
        "Paid campaigns with tracking set up before spend starts",
        "Email sequences and retargeting flows that run without manual sending",
        "Review requests and reputation workflows built into the customer journey",
      ],
    },
    capabilities: [
      { t: "Content & Social Media", d: "Planned content and posting that keeps your brand visible." },
      { t: "Paid Ads", d: "Campaigns built to drive real enquiries, with tracking in place." },
      { t: "Photo & Video", d: "Visual content for your site, social channels and campaigns." },
      { t: "Marketing Automation", d: "AI-assisted email sequences, retargeting flows and campaign logic." },
      { t: "SEO & Content Strategy", d: "Search-focused pages and articles structured to be found and cited." },
      { t: "Reviews & Reputation", d: "Automated review requests and response workflows." },
    ],
    useCases: [
      { t: "Launch campaign", d: "A new service or location announced across site, social and paid channels." },
      { t: "Nurture sequence", d: "New leads receive a timed, personalised sequence until they book or opt out." },
      { t: "Content engine", d: "A repeatable process that turns your expertise into regular posts and articles." },
      { t: "Review growth", d: "Customers are asked for a review automatically after a completed job." },
    ],
    workflow: [
      { t: "Audit", d: "Channels, audience and current performance." },
      { t: "Plan", d: "Positioning, content and campaign roadmap." },
      { t: "Launch", d: "Produce, publish and switch on tracking." },
      { t: "Optimise", d: "Measure, test and reallocate effort." },
    ],
    exampleSlugs: [],
    faq: [
      { q: "Do you run ads directly?", a: "Yes. We set up and manage paid campaigns, with conversion tracking configured before spend begins." },
      { q: "Can marketing connect to my CRM?", a: "Yes. Leads from forms and campaigns can flow into your CRM and trigger follow-up sequences automatically." },
      { q: "Do you produce content?", a: "Yes. Content, social media, photo and video are part of the service." },
      { q: "How do you report results?", a: "We agree the metrics that matter for your business at the start and report against them, not vanity numbers." },
      { q: "Do you do local SEO for GTA businesses?", a: "Yes. We structure service and service-area pages, guide your Google Business Profile setup and work on citations for the cities you actually serve." },
      { q: "Do your email sequences follow Canadian anti-spam rules?", a: "Sequences are built around consent, clear sender identification and working unsubscribe links, which Canada's Anti-Spam Legislation (CASL) expects of commercial messages." },
    ],
  },
  {
    slug: "technology-consulting",
    n: "04",
    short: "Tech Consulting",
    name: "Technology Consulting",
    icon: "layers",
    card: "AI readiness, architecture and the technology decisions around it.",
    graphic: "consulting",
    heroTitle: ["Clear technology decisions,", "built to scale."],
    intro:
      "Strategy, architecture, IT setup and security for growing businesses: a clear plan for which tools to use, how they connect and how to keep them protected.",
    metaTitle: "Technology Consulting, IT Setup & Cybersecurity | ARKA",
    metaDesc:
      "AI and automation strategy, systems architecture, tool selection, IT setup and cybersecurity for small and growing businesses in the GTA and beyond.",
    problems: [
      { t: "Tool sprawl", d: "Subscriptions pile up while the team still works around the gaps between them." },
      { t: "No roadmap", d: "Technology decisions are made one emergency at a time." },
      { t: "Security gaps", d: "Small businesses are easy targets because basic protections were never set up." },
      { t: "Setup friction", d: "New staff, devices and offices take days to get working properly." },
    ],
    solution: {
      lead: "We review how your business actually runs, then design a practical architecture and roadmap, and can implement it with you.",
      points: [
        "Workflow and tool audit with clear recommendations",
        "Architecture for systems that can grow with the business",
        "IT and office setup so teams are productive from day one",
        "Security fundamentals informed by an IT and cybersecurity background",
      ],
    },
    capabilities: [
      { t: "AI & Automation Strategy", d: "Find where AI creates real leverage and where it doesn't." },
      { t: "Systems Architecture", d: "How your tools, data and integrations should fit together." },
      { t: "Tool Selection", d: "Choose platforms that fit your workflows and budget." },
      { t: "IT & Office Setup", d: "Devices, accounts, email and workspace configured properly." },
      { t: "Cybersecurity", d: "Practical protection for accounts, devices and data." },
      { t: "Implementation Support", d: "Hands-on help turning the plan into working systems." },
    ],
    useCases: [
      { t: "Automation readiness", d: "Identify the workflows worth automating first, and in what order." },
      { t: "Stack consolidation", d: "Replace overlapping tools with a smaller, connected set." },
      { t: "New office or team", d: "Get people, devices and accounts set up securely." },
      { t: "Security baseline", d: "Close the common gaps that leave small businesses exposed." },
    ],
    workflow: [
      { t: "Assess", d: "Current tools, workflows and risks." },
      { t: "Design", d: "Target architecture and priorities." },
      { t: "Roadmap", d: "Sequenced plan with clear next steps." },
      { t: "Implement", d: "Build, migrate and secure, together." },
    ],
    exampleSlugs: [],
    faq: [
      { q: "Is consulting a separate engagement?", a: "It can be. Many projects start with a strategy session that becomes the plan for a build." },
      { q: "Do you only advise, or also implement?", a: "Both. We can hand you a roadmap or build it with you." },
      { q: "Do you work remotely?", a: "Yes. ARKA is based in the Greater Toronto Area and works with clients remotely, across time zones." },
      { q: "What does the first conversation cover?", a: "Your current setup, what is slowing you down and where technology can help. You leave with clear next steps either way." },
      { q: "Should we build custom software or buy an off-the-shelf tool?", a: "A short tool and workflow review usually answers that. If an existing product fits, we recommend it and help you configure and connect it; custom software is for processes no product handles well." },
      { q: "Do you help small businesses with cybersecurity?", a: "Yes. We set up practical protections such as multi-factor authentication, password management, device updates, backups and sensible account permissions." },
    ],
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);

export type Project = {
  slug: string;
  name: string;
  category: string;
  sector: string;
  location: string;
  summary: string;
  overview: string;
  scope: string[];
  /** What the site had to do, what was built, and questions about this kind of build.
      Written from what is visible on the live site; no results are claimed. */
  brief: string;
  built: { t: string; d: string }[];
  faq: { q: string; a: string }[];
  url: string;
  image?: string;
  wave: number; // contour-wave variant
};

/* Real ARKA client builds. Descriptions reflect each live site's public
   positioning; no performance metrics are published without client approval. */
export const PROJECTS: Project[] = [
  {
    slug: "royal-caspian",
    name: "Royal Caspian",
    category: "Web Platform",
    sector: "Luxury residential & commercial cleaning",
    location: "Toronto & GTA",
    summary: "Luxury cleaning brand website with service and location pages built for search.",
    overview:
      "Royal Caspian is a luxury cleaning company serving Toronto and the GTA: estate, house, deep, office and Airbnb cleaning by consultation. ARKA designed and built the website and its search foundations.",
    scope: ["Website design & development", "Service & location page architecture", "Technical & local SEO"],
    brief:
      "Royal Caspian sells two very different things: private home care and contract cleaning for businesses. The site had to serve both, in every city the company covers, without sounding like two companies.",
    built: [
      { t: "A page for each job and place", d: "85 pages: one per service, separate residential and commercial pages for each city, and pages for Toronto neighbourhoods." },
      { t: "A quote that starts with one tap", d: "The first question on the homepage is what needs cleaning. The answer carries through to the enquiry form." },
      { t: "Guides that answer first", d: "15 cleaning guides open with a short answer, then the detail, so people and AI search can both use them." },
      { t: "Readable without scripts", d: "Every page is delivered as finished HTML, so search engines see the full text straight away." },
    ],
    faq: [
      { q: "Why does a local service company need so many pages?", a: "Because people search for a job in a place, such as office cleaning in Markham. One page per real service and area can answer that properly. A single services page cannot." },
      { q: "How do you stop city pages from repeating each other?", a: "Each one needs its own content: the business districts, the building types and the questions that apply there. If there is nothing local to say, the page should not exist." },
    ],
    url: "https://www.royalcaspiancleaning.com",
    wave: 0,
  },
  {
    slug: "healexa-clinic",
    name: "Healexa Clinic",
    category: "Healthcare Website",
    sector: "Multidisciplinary health clinic",
    location: "North York & Thornhill",
    summary: "Clinic website for physiotherapy, chiropractic, massage and acupuncture services.",
    overview:
      "Healexa is a multidisciplinary clinic in North York and Thornhill offering physiotherapy, chiropractic care, therapeutic massage and acupuncture. ARKA designed and built the clinic's website.",
    scope: ["Website design & development", "Service & practitioner pages"],
    brief:
      "Patients arrive with a sore back, not a treatment name. The site had to help them recognise their problem, see who would treat them and reach the clinic quickly.",
    built: [
      { t: "Therapies in one place", d: "Physiotherapy, chiropractic care, massage and acupuncture are explained together, so patients can compare them." },
      { t: "The first visit, explained", d: "A step-by-step section shows what happens at an appointment, from arrival to a treatment plan." },
      { t: "A quiz that points the way", d: "A short body quiz helps visitors work out where to start before they call." },
      { t: "Calling comes first", d: "Call-to-book buttons stay close at hand, with both clinic numbers listed." },
    ],
    faq: [
      { q: "What should a clinic website show first?", a: "What the clinic treats, where it is and how to book. Practitioner names and what happens at a first visit come next, because they answer the worries that stop people from booking." },
      { q: "Can a clinic website take bookings online?", a: "Yes, by connecting it to the clinic’s booking system. Where most patients prefer to phone, clear call buttons can work better than a form." },
    ],
    url: "https://www.drhealexa.com",
    wave: 1,
  },
  {
    slug: "mehri-noshad",
    name: "Mehri Noshad",
    category: "Real Estate Website",
    sector: "Real estate sales representative",
    location: "Toronto & GTA",
    summary: "Personal brand website for a GTA real estate sales representative.",
    overview:
      "Mehri Noshad is a RE/MAX sales representative serving the Greater Toronto Area. ARKA designed and built the personal brand website.",
    scope: ["Website design & development", "Personal brand presentation"],
    brief:
      "Real estate clients choose a person before they choose a property. The site had to put the agent first and still give every listing a page worth sharing.",
    built: [
      { t: "The agent up front", d: "The name, the brokerage and two clear actions, request listings or book a consultation, fill the first screen." },
      { t: "A page for each property", d: "Ten property pages carry the size, features and neighbourhood in the same order, so they are easy to compare." },
      { t: "Showing requests on the listing", d: "Each property page has its own request form, so an enquiry arrives with the address attached." },
      { t: "Three ways to work together", d: "Buying, selling and investing each have a plain list of what is included." },
    ],
    faq: [
      { q: "Should an agent have a personal website as well as a brokerage page?", a: "It helps. A brokerage page follows the brokerage’s layout and lists many agents. A personal site can explain how one agent works and stays with them if they move." },
      { q: "Can listings update automatically?", a: "They can be connected to a listing feed where the brokerage and board allow it, or added by hand when the agent prefers to share a selected few." },
    ],
    url: "https://www.mehrinoshad.ca",
    wave: 2,
  },
  {
    slug: "six-side-marketing",
    name: "Six Side Marketing",
    category: "Agency Website",
    sector: "Creative marketing & production",
    location: "Toronto",
    summary: "Website for a Toronto creative marketing and production team.",
    overview:
      "Six Side Marketing is a Toronto creative marketing team covering strategy, cinematic content, ads, websites and CRM. ARKA designed and built the team's website.",
    scope: ["Website design & development", "Portfolio & services presentation"],
    brief:
      "Six Side Marketing works across film, ads, websites and CRM for several industries. The site had to show that range while letting a realtor or a beauty brand find their own part quickly.",
    built: [
      { t: "Two ways in", d: "Visitors can browse by service or by industry, and both routes lead to the same work." },
      { t: "A home for real estate", d: "Real estate has its own section covering eight services, from listing launches to follow-up." },
      { t: "A brief instead of a blank box", d: "The real estate form asks for brokerage, project, area, timeline and budget, so the first call starts with facts." },
      { t: "Work people can watch", d: "The portfolio puts films, reels and photography at the centre of the site." },
    ],
    faq: [
      { q: "Should an agency site be organised by service or by industry?", a: "Both, if the work supports it. Buyers who know what they need look for the service. Buyers who don’t look for someone who understands their industry." },
      { q: "How do you keep a video-heavy site fast?", a: "Show a still image first and load the video only when it is needed. The page stays quick on a phone and nothing is lost visually." },
    ],
    url: "https://sixsidemarketing.com",
    wave: 3,
  },
  {
    slug: "noctavius-aviation",
    name: "Noctavius Aviation",
    category: "Aviation Website",
    sector: "Private aircraft detailing",
    location: "Toronto & Ontario",
    summary: "Brand and website for a private aircraft detailing service across Ontario.",
    overview:
      "Noctavius Aviation provides private aircraft detailing for jets, turboprops and helicopters in Toronto and across Ontario. ARKA built the website and its brand presentation.",
    scope: ["Website design & development", "Brand presentation", "Regional service pages"],
    brief:
      "The people who approve aircraft detailing want to know exactly what will be done, with which materials, and where. The site had to answer those questions before the first call.",
    built: [
      { t: "Organised the way operators think", d: "117 pages by service, aircraft maker, type of client and location." },
      { t: "Every surface has a method", d: "Paint, leather, cockpit, galley and brightwork each have their own page explaining the approach." },
      { t: "Consultation, not a price list", d: "The enquiry asks about the aircraft and where it is based, because each scope is written before booking." },
      { t: "Built for search from the start", d: "Each page has its own title, structured data and links to related services and locations." },
    ],
    faq: [
      { q: "Is a large website worth it for a specialist business?", a: "It can be when buyers ask detailed questions. Each page should answer one of them. Pages that only repeat the same text with a new keyword do more harm than good." },
      { q: "Can one owner run two brands on separate websites?", a: "Yes. When the customers and the service are different, separate sites keep each message clear, and one can link to the other where it helps." },
    ],
    url: "https://www.noctaviusaviation.com",
    wave: 4,
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);

export const PROCESS = [
  { n: "01", t: "Discover", d: "Goals, audience and opportunity." },
  { n: "02", t: "Build", d: "Design, develop and integrate." },
  { n: "03", t: "Grow", d: "Launch, market and optimize." },
  { n: "04", t: "Scale", d: "Iterate and expand results." },
];

/* Capability labels instead of unverified counts (no "50+ projects"). */
export const STUDIO_FACTS = [
  { v: "5+", l: "Sites Launched" },
  { v: "AI", l: "Powered Delivery" },
  { v: "1:1", l: "Founder-Led" },
  { v: "GTA", l: "Based · Worldwide" },
];

export const PRINCIPLES = [
  { t: "Founder-led, not outsourced", d: "You work directly with the person designing and building your system. No account managers, no hand-offs." },
  { t: "No templates", d: "Every system is built around your workflows, your tools and your customers." },
  { t: "AI-powered efficiency", d: "AI accelerates our production, so you get senior-level work without agency overhead." },
  { t: "You own it", d: "Code, workflows and integrations are transferred to you." },
];

/* ── Home: plain-language answers to "what do you do and how can you help me?"
   Every link points to an existing indexable page. No invented numbers. ── */
export const HOME_OFFERS = [
  {
    id: "assistants",
    n: "01",
    t: "AI chatbots & receptionists",
    d: "An assistant trained on your business that answers questions, qualifies leads and books appointments on your site, day and night.",
    gets: ["Replies in seconds, even after hours", "Leads qualified and booked into your calendar", "Hand-off to a person for anything complex"],
    to: "/services/ai-solutions",
    links: [
      { to: "/ai-receptionist-toronto", label: "AI receptionist" },
      { to: "/ai-chatbot-development-toronto", label: "AI chatbots" },
      { to: "/ai-customer-service-toronto", label: "AI customer service" },
    ],
  },
  {
    id: "automation",
    n: "02",
    t: "Automation of the busywork",
    d: "We connect your inbox, CRM, calendar and spreadsheets so follow-ups, data entry and reports run on their own.",
    gets: ["No more copying data between tools", "Every lead followed up automatically", "Reports built for you, not by you"],
    to: "/ai-automation-toronto",
    links: [
      { to: "/ai-automation-toronto", label: "AI automation" },
      { to: "/n8n-make-automation-agency", label: "n8n & Make" },
      { to: "/crm-automation-toronto", label: "CRM automation" },
    ],
  },
  {
    id: "strategy",
    n: "03",
    t: "AI strategy & consulting",
    d: "Not sure where AI fits? We look at how your business actually runs, show you where AI pays off, and give you a clear plan and quote.",
    gets: ["A short list of what is worth doing first", "Honest advice on what AI should not do", "A plan you can build with us or on your own"],
    to: "/ai-consulting-toronto",
    links: [
      { to: "/ai-consulting-toronto", label: "AI consulting" },
      { to: "/ai-strategy-consulting", label: "AI strategy" },
      { to: "/ai-readiness-assessment", label: "AI readiness" },
    ],
  },
  {
    id: "web",
    n: "04",
    t: "Websites, software & growth",
    d: "Fast, mobile-first websites and web apps built to show up on Google and turn visitors into enquiries, plus the marketing that feeds them.",
    gets: ["Custom design, no templates", "Built for search from day one", "Forms and bookings that reach you"],
    to: "/services/web-development",
    links: [
      { to: "/web-design-toronto", label: "Web design" },
      { to: "/web-app-development-toronto", label: "Web apps" },
      { to: "/local-seo-toronto", label: "Local SEO" },
    ],
  },
];

export const HOME_PROBLEMS = [
  { p: "Leads wait hours for a reply, or never get one.", f: "An AI assistant answers in seconds and books the call.", to: "/ai-receptionist-toronto" },
  { p: "Your team re-types the same data every day.", f: "Automations move it between your tools for you.", to: "/ai-automation-toronto" },
  { p: "You know AI could help, but not where to start.", f: "One strategy call gives you a clear first step.", to: "/ai-strategy-consulting" },
  { p: "Your website looks dated and brings few enquiries.", f: "A fast, clear site built to rank and convert.", to: "/website-redesign-toronto" },
];

export const INDUSTRIES = [
  { t: "Clinics & health", d: "Booking, intake and patient questions.", to: "/ai-consulting-for-clinics" },
  { t: "Real estate", d: "Lead follow-up and listing enquiries.", to: "/ai-automation-for-real-estate" },
  { t: "Professional services", d: "Intake, documents and client updates.", to: "/ai-consulting-professional-services" },
  { t: "Home services", d: "Quotes, scheduling and reviews.", to: "/home-service-business-websites" },
  { t: "Restaurants & retail", d: "Websites, ordering and enquiries.", to: "/restaurant-website-design-toronto" },
  { t: "Small businesses", d: "Practical AI without the overhead.", to: "/ai-consulting-small-business" },
];

export const HOME_STEPS = [
  { t: "Free strategy call", d: "Tell us how your business runs and where time or leads are lost. You leave with clear next steps either way." },
  { t: "Plan & quote", d: "We scope exactly what to build and send a clear quote before any work starts." },
  { t: "Build & launch", d: "We build it, test it with real cases, connect it to your tools and go live." },
  { t: "Support & improve", d: "We monitor results and extend what works. You own everything we deliver." },
];

export const HOME_FAQ = [
  {
    q: "What does ARKA do?",
    a: "ARKA is an AI consulting company in Toronto. We help small and growing businesses use AI to save time and win more customers: AI chatbots and receptionists, workflow automation, AI strategy, and the websites and software they run on.",
  },
  {
    q: "Who does ARKA work with?",
    a: "Owner-led and growing businesses such as clinics, real estate teams, professional services firms, home service companies and local shops, across Toronto and the GTA and remotely worldwide.",
  },
  {
    q: "How much does AI consulting cost?",
    a: "Every project is scoped and quoted individually after a free strategy call, so you only pay for what your business needs. There is no public price list.",
  },
  {
    q: "Do I need to be technical to work with ARKA?",
    a: "No. You explain the problem in plain terms; we handle everything technical and explain the result in plain terms too.",
  },
  {
    q: "Which AI tools do you use?",
    a: "Large language models such as Claude, OpenAI and Google Gemini, automation platforms such as n8n and Make, and custom code where a tool does not fit. We choose per project.",
  },
  {
    q: "Who owns what ARKA builds?",
    a: "You do. The code, workflows and integrations we deliver are transferred to you.",
  },
];
