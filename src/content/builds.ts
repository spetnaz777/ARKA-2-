/* Systems and apps, next to the client websites in site.ts. Every line here
   describes something that exists: the n8n workflows as exported, Nordy as listed
   on the App Store, and two private apps shown with sample data. No results or numbers are claimed. */
export const NORDY_URL = "https://apps.apple.com/ca/app/nordy/id6805612729";

export type Flow = { t: string; d: string; x: number; y: number };
/* x and y place each workflow on the 1200 by 380 board. */
export const FLOWS: Flow[] = [
  { t: "Lead finder", d: "Searches the web for businesses that fit, has AI check each one, then finds a contact address and verifies it.", x: 97, y: 170 },
  { t: "Email sender", d: "Writes a separate email for each business, checks it against the rules, and sends them one at a time, Monday to Saturday.", x: 400, y: 170 },
  { t: "Inbox", d: "Reads every reply and sorts it. It answers, leaves a draft for a person, or alerts the owner when someone wants to book.", x: 700, y: 170 },
  { t: "Follow-ups", d: "Writes only to people who replied and then went quiet. Two messages at most, then it stops.", x: 1080, y: 170 },
  { t: "Bounces", d: "Catches addresses that no longer work and makes sure nothing is sent to them again.", x: 550, y: 310 },
  { t: "Weekly report", d: "Adds up the week and emails the owner a summary.", x: 850, y: 310 },
  { t: "Error alert", d: "If any workflow fails, the owner gets an email about it.", x: 1103, y: 310 },
];

export type Build = { slug: string; name: string; short: string; card: string; intro: string; metaTitle: string; metaDesc: string };
export const BUILDS: Build[] = [
  {
    slug: "n8n-outreach-system",
    name: "An n8n system that finds leads and answers replies.",
    short: "n8n outreach system",
    card: "Seven connected workflows that find leads, write to them and handle the replies.",
    intro: "Seven workflows, one system.",
    metaTitle: "n8n Automation Example: AI Outreach & Inbox System | ARKA",
    metaDesc: "How ARKA built an n8n system for a GTA service company: AI lead finding, personal outreach, reply handling, follow-ups and booking alerts.",
  },
  {
    slug: "nordy",
    name: "Nordy, a focus app for iPhone.",
    short: "Nordy",
    card: "A habit and focus app for iPhone, told as a Viking saga. On the App Store.",
    intro: "Habits and focus, told as a Viking saga.",
    metaTitle: "Nordy: iPhone Habit & Focus App Built by ARKA",
    metaDesc: "Nordy is a Viking-themed habit and focus app for iPhone, designed and built by ARKA: quests, app limits and Lock Screen focus sessions.",
  },
  {
    slug: "caspian-crm",
    name: "Caspian CRM, a company in one app.",
    short: "Caspian CRM",
    card: "A private CRM for a luxury cleaning company, on iPhone and on the web. By demo.",
    intro: "Jobs, clients and money, on iPhone and on the web.",
    metaTitle: "Caspian CRM: Custom CRM & iPhone App Built by ARKA",
    metaDesc: "A custom CRM ARKA built for a Toronto cleaning company: jobs, leads, invoices and profit on iPhone and web, in sync with Google Calendar. See it by demo.",
  },
  {
    slug: "caspian-quote",
    name: "Caspian Quote, a price on the spot.",
    short: "Caspian Quote",
    card: "An iPhone app that prices a cleaning visit room by room. By demo.",
    intro: "Walk through the home, leave with a price.",
    metaTitle: "Caspian Quote: Cleaning Estimate App Built by ARKA",
    metaDesc: "An iPhone app ARKA built for a Toronto cleaning company: price a visit room by room, send the quote, book the job and make the invoice. See it by demo.",
  },
];
export const buildBySlug = (s: string) => BUILDS.find((b) => b.slug === s);

export const NORDY_POINTS = [
  { t: "Habits become quests", d: "Finish them and your saga moves through fifteen stages." },
  { t: "The Ward", d: "Give distracting apps a daily budget. When it runs out, they stay shut." },
  { t: "Focus that holds", d: "Timed sessions you can see on the Lock Screen." },
  { t: "Private by design", d: "How you use your apps never leaves your phone." },
];
export type AppShow = { slug: string; name: string; title: string; lede: string; pageTitle: string; pageLede: string; scenes: { n: string; alt: string }[]; points: { t: string; d: string }[]; url?: string };
export const NORDY: AppShow = {
  slug: "nordy", name: "Nordy", url: NORDY_URL,
  title: "Nordy, on the App Store.",
  lede: "A habit and focus app for iPhone, told as a Viking saga. We designed and built it.",
  pageTitle: "A saga instead of a checklist.",
  pageLede: "We designed and built Nordy for iPhone, from the first screen to the App Store.",
  scenes: [
    { n: "snow", alt: "A snowy forest path between carved pines, from Nordy" },
    { n: "fjord", alt: "Nordy the Viking sitting on a cliff above a fjord" },
    { n: "giant", alt: "A longship sailing past a sleeping frost giant, from Nordy" },
  ],
  points: NORDY_POINTS,
};
/* Private apps: not in a store, shown by demo. Their screens hold invented sample data only. */
export const CASPIAN_CRM: AppShow = {
  slug: "caspian-crm", name: "Caspian CRM",
  title: "Caspian CRM, by demo.",
  lede: "The whole of a luxury cleaning company in one private app, on iPhone and on the web. We designed and built it. Request a demo to see it.",
  pageTitle: "The whole day on one screen.",
  pageLede: "It is a private app, so it is not in the App Store. Request a demo and we will show you around. The screens here use sample data.",
  scenes: [
    { n: "today", alt: "The Today screen of Caspian CRM, with follow-ups waiting. Sample data." },
    { n: "profit", alt: "The profit screen of Caspian CRM, with revenue, costs and a profit gauge. Sample data." },
    { n: "calendar", alt: "The calendar of Caspian CRM, with the month and today's visits. Sample data." },
  ],
  points: [
    { t: "One calendar", d: "Move a visit in the app or in Google Calendar and the other one follows." },
    { t: "Nothing to tick off", d: "When a visit is over, it marks itself complete and counts as revenue." },
    { t: "Every lead in view", d: "Leads, follow-ups and outreach emails sit next to the clients they become." },
    { t: "Only your people", d: "Only approved people can sign in, and a second step can be added to each account." },
  ],
};
export const CASPIAN_QUOTE: AppShow = {
  slug: "caspian-quote", name: "Caspian Quote",
  title: "Caspian Quote, by demo.",
  lede: "A private iPhone app that prices a cleaning visit while you are still in the home. We designed and built it. Request a demo to see it.",
  pageTitle: "Room by room, to one price.",
  pageLede: "It is a private app, so it is not in the App Store. Request a demo and we will price a home with you. The screens here use sample data.",
  scenes: [
    { n: "price", alt: "Caspian Quote pricing a three-bedroom house. Sample data." },
    { n: "rooms", alt: "The room list in Caspian Quote, with the kitchen set to heavy. Sample data." },
    { n: "quote", alt: "An approved quote in Caspian Quote, ready to share or book. Sample data." },
  ],
  points: [
    { t: "Each room counts", d: "A busy kitchen changes the kitchen, not the whole house." },
    { t: "The right team", d: "See how long the visit takes with one cleaner or four." },
    { t: "Quote to invoice", d: "The quote and the invoice are PDFs, made from the price you approved." },
    { t: "Straight to the calendar", d: "Book the job and it appears in the CRM and in Google Calendar." },
  ],
};
export const APPS: AppShow[] = [NORDY, CASPIAN_CRM, CASPIAN_QUOTE];
export const FLOW_RULES = [
  { t: "Every AI email is checked", d: "A second step reviews each message. If it fails, a plain template goes out instead." },
  { t: "It stops when asked", d: "Anyone who unsubscribes goes on a list that is checked before every send." },
  { t: "A person stays in charge", d: "Replies can go out on their own or wait as drafts. Difficult ones always go to the owner." },
  { t: "It starts slowly", d: "The number of emails per day grows step by step." },
  { t: "There is an off switch", d: "One setting pauses all sending." },
  { t: "It remembers", d: "Every message and reply is stored, so each answer knows the conversation so far." },
];
