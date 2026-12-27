/* Systems and apps, next to the client websites in site.ts. Every line here
   describes something that exists: the n8n workflows as exported, and Nordy as
   listed on the App Store. No results or numbers are claimed. */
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
    intro: "Seven connected workflows, built for a service company in the GTA.",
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
];
export const buildBySlug = (s: string) => BUILDS.find((b) => b.slug === s);

export const NORDY_POINTS = [
  { t: "Habits become quests", d: "Finish them and your saga moves through fifteen stages." },
  { t: "The Ward", d: "Give distracting apps a daily budget. When it runs out, they stay shut." },
  { t: "Focus that holds", d: "Timed sessions you can see on the Lock Screen." },
  { t: "Private by design", d: "How you use your apps never leaves your phone." },
];
export const FLOW_RULES = [
  { t: "Every AI email is checked", d: "A second step reviews each message. If it fails, a plain template goes out instead." },
  { t: "It stops when asked", d: "Anyone who unsubscribes goes on a list that is checked before every send." },
  { t: "A person stays in charge", d: "Replies can go out on their own or wait as drafts. Difficult ones always go to the owner." },
  { t: "It starts slowly", d: "The number of emails per day grows step by step." },
  { t: "There is an off switch", d: "One setting pauses all sending." },
  { t: "It remembers", d: "Every message and reply is stored, so each answer knows the conversation so far." },
];
