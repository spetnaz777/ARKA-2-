/* POST /api/contact — Vercel Function (Node runtime, Web Request/Response).

   Server-side validation, honeypot + minimum fill time, best-effort per-IP
   rate limiting, and delivery through Resend's HTTP API. Requires:
     RESEND_API_KEY  — Resend API key
     CONTACT_TO      — inbox that receives enquiries
     CONTACT_FROM    — verified sender, e.g. "ARKA <hello@mail.arkalegion.com>"
     CONTACT_REPLY_TO — optional; where visitors' replies go (default arka.secops@gmail.com)
   Sends the enquiry to the team (must succeed) and a confirmation with a ticket
   reference to the visitor (best effort).
   If any are missing the function returns 503 and the form shows an honest
   "not sent" message with the direct email address. It never fakes success. */

/* the current names (site.ts SERVICES[].name) plus the older label still in caches */
const SERVICES = ["AI Consulting & Solutions", "AI Solutions", "Web & Software Development", "Digital Marketing", "Technology Consulting"];
const BUDGETS = ["", "Under $5k", "$5k – $15k", "$15k – $50k", "$50k+", "Not sure yet"];
const TIMELINES = ["", "As soon as possible", "Within 1–3 months", "3–6 months", "Just exploring"];

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>(); // per warm instance; best-effort only

type Body = Record<string, unknown>;

const json = (status: number, data: object) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function validateBody(b: Body) {
  const fields: Record<string, string> = {};
  const name = str(b.name, 120);
  const email = str(b.email, 200);
  const company = str(b.company, 160);
  const details = typeof b.details === "string" ? b.details.trim() : "";
  const services = Array.isArray(b.services) ? b.services.filter((s): s is string => typeof s === "string") : [];
  const budget = str(b.budget, 40);
  const timeline = str(b.timeline, 40);
  const phone = str(b.phone, 40); // optional, from the estimator
  const estimate = b.source === "estimator";

  if (name.length < 2) fields.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || /[\r\n]/.test(email)) fields.email = "Please enter a valid email address.";
  if (!services.length || services.some((s) => !SERVICES.includes(s))) fields.services = "Choose at least one service.";
  if (details.length < 20) fields.details = "Tell us a little more (at least 20 characters).";
  if (details.length > 5000) fields.details = "Please keep project details under 5,000 characters.";
  if (!BUDGETS.includes(budget)) fields.budget = "Invalid budget option.";
  if (!TIMELINES.includes(timeline)) fields.timeline = "Invalid timeline option.";
  if (phone && !/^[+\d][\d\s().+-]{6,}$/.test(phone)) fields.phone = "Please check the phone number, or leave it empty.";
  if (b.consent !== true) fields.consent = "Please confirm we may contact you about your enquiry.";

  return { ok: Object.keys(fields).length === 0, fields, data: { name, email, company, details, services, budget, timeline, phone, estimate } };
}

function rateLimited(ip: string, now = Date.now()) {
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  return list.length > MAX_PER_WINDOW;
}

export async function POST(request: Request): Promise<Response> {
  const type = request.headers.get("content-type") ?? "";
  if (!type.includes("application/json")) return json(415, { ok: false, error: "Unsupported content type." });

  const len = Number(request.headers.get("content-length") ?? 0);
  if (len > 20_000) return json(413, { ok: false, error: "Message is too large." });

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) return json(429, { ok: false, error: "Too many messages from this connection. Please try again later or email us directly." });

  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return json(400, { ok: false, error: "Invalid request." });
  }

  // Spam traps: filled honeypot or a form submitted faster than a human can.
  // Respond like a validation failure (not a fake success) and send nothing.
  if (str(body.website, 200) || (typeof body.elapsedMs === "number" && body.elapsedMs < 2500)) {
    return json(400, { ok: false, error: "Your message could not be verified. Please try again." });
  }

  const v = validateBody(body);
  if (!v.ok) return json(422, { ok: false, error: "Please correct the highlighted fields.", fields: v.fields });

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.error("contact: delivery not configured (RESEND_API_KEY / CONTACT_TO / CONTACT_FROM missing)");
    return json(503, { ok: false, error: "Online enquiries are temporarily unavailable, so your message was not sent." });
  }

  const d = v.data;
  const ticket = makeTicket();
  const replyTo = process.env.CONTACT_REPLY_TO || "arka.secops@gmail.com";
  const rows: [string, string][] = [
    ["Ticket", ticket],
    ["Name", d.name],
    ["Email", d.email],
    ["Company", d.company || "—"],
    ["Services", d.services.join(", ")],
    ...(d.phone ? [["Phone", d.phone] as [string, string]] : []),
    ...(d.timeline ? [["Timing", d.timeline] as [string, string]] : []),
  ];
  const kind = d.estimate ? "estimate request" : "enquiry";

  // 1) The enquiry to ARKA. This one must land, or the visitor is told it was not sent.
  const team = await send(RESEND_API_KEY, {
    from: CONTACT_FROM,
    to: CONTACT_TO.split(",").map((s) => s.trim()),
    reply_to: d.email,
    subject: `New ${kind} ${ticket} · ${d.name.replace(/[\r\n]/g, " ")} · ${d.services.join(", ")}`,
    text: `${rows.map(([k, val]) => `${k}: ${val}`).join("\n")}\n\nProject details:\n${d.details}\n`,
    html: teamHtml(rows, d.details),
    headers: { "X-Entity-Ref-ID": ticket },
  });
  if (!team.ok) {
    console.error("contact: resend error (team)", team.status, team.body);
    return json(502, { ok: false, error: "Our email service didn't accept the message, so it was not sent." });
  }

  // 2) Confirmation to the visitor. Nice to have: the enquiry already reached us.
  const first = d.name.split(/\s+/)[0];
  const visitor = await send(RESEND_API_KEY, {
    from: CONTACT_FROM,
    to: [d.email],
    reply_to: replyTo,
    subject: `${d.estimate ? "Estimate request" : "Enquiry"} received ✓ · ${ticket} · ARKA`,
    text: `Hi ${first},\n\nThanks for reaching out to ARKA. Your enquiry is in, reference ${ticket}. A member of our team will reply within one business day.\n\nWhat you sent:\n${rows.slice(3).map(([k, val]) => `${k}: ${val}`).join("\n")}\n\n${d.details}\n\nReply to this email if you want to add anything.\n\nARKA · AI, Software & Digital Growth · https://www.arkalegion.com\n`,
    html: visitorHtml(first, ticket, rows.slice(3), d.details),
    headers: { "X-Entity-Ref-ID": `${ticket}-c` },
  });
  if (!visitor.ok) console.error("contact: confirmation to visitor failed (team copy delivered)", visitor.status, visitor.body);

  return json(200, { ok: true, ticket });
}

/* ── helpers ─────────────────────────────────────────────────────────── */

function makeTicket(now = new Date()) {
  const y = String(now.getUTCFullYear()).slice(2);
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const day = String(now.getUTCDate()).padStart(2, "0");
  const rand = Array.from(crypto.getRandomValues(new Uint8Array(3)), (b) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b % 32]).join("");
  return `ARK-${y}${m}${day}-${rand}`;
}

async function send(key: string, payload: Record<string, unknown>) {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return { ok: res.ok, status: res.status, body: res.ok ? "" : await res.text().catch(() => "") };
  } catch (err) {
    return { ok: false, status: 0, body: String(err) };
  }
}

const FONT = "-apple-system,BlinkMacSystemFont,'SF Pro Text','Inter','Segoe UI',Helvetica,Arial,sans-serif";
const MONO = "'Geist Mono',ui-monospace,Menlo,Consolas,monospace";
const SITE = "https://www.arkalegion.com";

/* Dark ARKA shell: fog-forest header with the Anurati A R K A wordmark baked
   into the image (email apps ignore web fonts), chamfered-look panels,
   mono labels. Table layout + inline styles so Gmail/Outlook keep it. */
function shell(inner: string, preheader: string) {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"></head>
<body style="margin:0;padding:0;background:#05060a;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#05060a;padding:28px 10px;font-family:${FONT};color:#eceef3"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">
<tr><td><a href="${SITE}" style="display:block"><img src="${SITE}/email/arka-header.jpg" width="600" alt="A R K A" style="display:block;width:100%;max-width:600px;height:auto;border:0;border-radius:2px"></a></td></tr>
<tr><td style="padding:0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0c0e13;border:1px solid #23262e;border-top:0;border-radius:0 0 26px 2px">
<tr><td style="padding:34px 34px 30px">${inner}</td></tr></table></td></tr>
<tr><td style="padding:22px 8px 0;font-family:${MONO};font-size:11px;letter-spacing:0.18em;color:#6b7079;text-transform:uppercase" align="center">ARKA &nbsp;//&nbsp; Toronto &nbsp;//&nbsp; <a href="${SITE}" style="color:#9aa0aa;text-decoration:none">arkalegion.com</a></td></tr>
</table></td></tr></table></body></html>`;
}

const label = (t: string) => `<p style="margin:0 0 10px;font-family:${MONO};font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#7d838d">${t}</p>`;

function rowsHtml(rows: [string, string][]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background:#11141a;border:1px solid #23262e;border-radius:2px 16px 2px 16px">${rows
    .map(([k, val], i) => `<tr><td style="padding:12px 16px;${i ? "border-top:1px solid #1c1f26;" : ""}font-family:${MONO};font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#7d838d;width:118px;vertical-align:top">${k}</td><td style="padding:12px 16px;${i ? "border-top:1px solid #1c1f26;" : ""}font-size:14px;color:#eceef3">${escapeHtml(val)}</td></tr>`)
    .join("")}</table>`;
}

const detailsHtml = (details: string) => `<div style="margin:0;padding:16px 18px;background:#11141a;border:1px solid #23262e;border-left:2px solid #c9ced8;border-radius:2px;font-size:15px;line-height:1.65;color:#d5d8df;white-space:pre-wrap">${escapeHtml(details)}</div>`;

const button = (href: string, text: string) => `<table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:#f2f3f7;border-radius:2px 14px 2px 14px"><a href="${href}" style="display:inline-block;padding:13px 22px;font-size:14px;font-weight:600;color:#05060a;text-decoration:none">${text} &rarr;</a></td></tr></table>`;

function teamHtml(rows: [string, string][], details: string) {
  const name = escapeHtml(rows[1][1]);
  return shell(`${label(`New website enquiry &nbsp;//&nbsp; ${rows[0][1]}`)}
<h1 style="margin:0 0 6px;font-size:28px;line-height:1.15;font-weight:600;letter-spacing:-0.02em;color:#f5f6f9">${name}</h1>
<p style="margin:0 0 24px;font-size:15px;color:#9aa0aa">${escapeHtml(rows[4][1])}</p>
${rowsHtml(rows)}
<div style="height:24px"></div>${label("Project details")}${detailsHtml(details)}
<div style="height:26px"></div>${button(`mailto:${encodeURIComponent(rows[2][1])}?subject=${encodeURIComponent(`Re: your ARKA enquiry ${rows[0][1]}`)}`, `Reply to ${name}`)}
<p style="margin:16px 0 0;font-size:13px;color:#7d838d">Or just hit reply. It goes straight to ${name}.</p>`, `${rows[1][1]} · ${rows[4][1]}`);
}

function visitorHtml(first: string, ticket: string, rows: [string, string][], details: string) {
  return shell(`<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 22px"><tr><td style="padding:7px 14px;border:1px solid #2f343d;border-radius:2px 12px 2px 12px;font-family:${MONO};font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#cfd3db">&#10003;&nbsp; Enquiry received &nbsp;//&nbsp; Complete</td></tr></table>
<h1 style="margin:0 0 14px;font-size:30px;line-height:1.12;font-weight:600;letter-spacing:-0.02em;color:#f5f6f9">Thanks, ${escapeHtml(first)}.<br>We have it from here.</h1>
<p style="margin:0 0 26px;font-size:16px;line-height:1.65;color:#c3c7cf">Your enquiry reached the ARKA team. A real person will reply within one business day, usually to book a free strategy call.</p>
${label("Your reference")}
<p style="margin:0 0 26px;font-family:${MONO};font-size:22px;letter-spacing:0.12em;color:#f5f6f9">${ticket}</p>
${label("What happens next")}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 26px">
${[["01", "We read it", "Today. Every enquiry is read by a person."], ["02", "Free call", "We learn how you run and what you need."], ["03", "Plan &amp; quote", "In writing, before any work starts."]]
  .map(([n, h, t]) => `<tr><td style="padding:10px 0;width:44px;vertical-align:top;font-family:${MONO};font-size:13px;color:#7d838d">${n}</td><td style="padding:10px 0;border-bottom:1px solid #1c1f26"><span style="font-size:15px;font-weight:600;color:#eceef3">${h}</span><br><span style="font-size:14px;color:#9aa0aa">${t}</span></td></tr>`)
  .join("")}</table>
${label("What you sent")}${rowsHtml(rows)}<div style="height:14px"></div>${detailsHtml(details)}
<div style="height:28px"></div>${button(SITE, "Visit arkalegion.com")}
<p style="margin:16px 0 0;font-size:13px;color:#7d838d">Want to add something? Just reply to this email.</p>`, `Enquiry received, reference ${ticket}. We'll reply within one business day.`);
}

export function GET(): Response {
  return json(405, { ok: false, error: "Method not allowed." });
}
