/* The estimator: pick what you need, one short step at a time, and the plan
   wires itself up beside it. The last step sends it to ARKA through
   /api/contact, the same mail route as the contact form. There are no prices
   here on purpose: the answer is a written scope and price by email. */
import { enterNext } from "../lib/enterNext";
import { useEffect, useRef, useState } from "react";
import { SITE } from "../content/site";
import { SECTORS } from "../home/content";
import { TIMELINES } from "../components/ContactForm";
import { Glass } from "./glass";
import { Fog, Head, Tick } from "./kit";
import { Wire } from "./Wire";

type Want = { t: string; d: string; service: string; parts: string[] };
const WANTS: Want[] = [
  { t: "AI receptionist or chatbot", d: "Answers, qualifies and books", service: "AI Consulting & Solutions", parts: ["Answer website visitors", "Book appointments", "Qualify leads", "Reply after hours", "Hand over to a person"] },
  { t: "Automation", d: "Your tools, wired together", service: "AI Consulting & Solutions", parts: ["Lead follow-up", "CRM updates", "Scheduling", "Quotes and documents", "Regular reports"] },
  { t: "AI plan or advice", d: "Where AI pays off for you", service: "Technology Consulting", parts: ["Find where AI fits", "Choose the right tools", "Help putting it in place"] },
  { t: "Website", d: "New, or a redesign", service: "Web & Software Development", parts: ["A new site", "A redesign", "Online booking or forms", "Online payments", "Built for search"] },
  { t: "Web app or internal tool", d: "Portals, dashboards, systems", service: "Web & Software Development", parts: ["Customer portal", "Internal dashboard", "Replace spreadsheets", "Connect other systems"] },
  { t: "Marketing and search", d: "Be found, then remembered", service: "Digital Marketing", parts: ["Local search", "Content and social", "Paid ads", "Photo and video", "Reviews"] },
];
const SIZES = ["Just me", "2 to 10 people", "11 to 50", "More than 50"];
const STARTS = ["Starting from scratch", "Improving what we have", "Replacing something"];
const STEPS = ["What you need", "What it should do", "Your business", "Your timing", "Your details"];

type Me = { name: string; email: string; phone: string; company: string; notes: string; consent: boolean; website: string };
const NOBODY: Me = { name: "", email: "", phone: "", company: "", notes: "", consent: false, website: "" };

function Choice({ name, items, value, many, onPick, big }: { name: string; items: { t: string; d?: string }[]; value: string[]; many?: boolean; onPick: (t: string) => void; big?: boolean }) {
  return (
    <div className={`e-opts${big ? " e-opts--big" : ""}`} role="group" aria-label={name}>
      {items.map((o) => (
        <label key={o.t} className="e-opt">
          <input type={many ? "checkbox" : "radio"} name={name} checked={value.includes(o.t)} onChange={() => onPick(o.t)} />
          <span><b>{o.t}</b>{o.d && <small>{o.d}</small>}</span><i aria-hidden="true" />
        </label>
      ))}
    </div>
  );
}

export function Estimator({ photo, mirror }: { photo: string; mirror?: boolean }) {
  const [step, setStep] = useState(0);
  const [wants, setWants] = useState<string[]>([]);
  const [parts, setParts] = useState<string[]>([]);
  const [biz, setBiz] = useState("");
  const [size, setSize] = useState("");
  const [from, setFrom] = useState("");
  const [when, setWhen] = useState("");
  const [me, setMe] = useState<Me>(NOBODY);
  const [errs, setErrs] = useState<Partial<Record<keyof Me, string>>>({});
  const [hint, setHint] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [msg, setMsg] = useState("");
  const started = useRef(0);
  const top = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (!moved.current) return;
    top.current?.focus({ preventScroll: true });
    const r = top.current?.getBoundingClientRect();
    if (r && (r.top < 90 || r.top > window.innerHeight * 0.6)) window.scrollBy({ top: r.top - 130, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [step, state]);

  const toggle = (list: string[], t: string) => (list.includes(t) ? list.filter((x) => x !== t) : [...list, t]);
  const chosen = WANTS.filter((w) => wants.includes(w.t));
  const does = chosen.flatMap((w) => w.parts.filter((p) => parts.includes(`${w.t}: ${p}`)));
  const answers = [wants.join(", "), does.join(", "), [biz, size, from].filter(Boolean).join(", "), when, ""];
  const need = [!wants.length && "Pick at least one to carry on.", false, !biz && "Pick the closest one to carry on.", !when && "Pick one to carry on.", false][step];

  const to = (n: number) => { moved.current = true; setHint(""); setStep(n); };
  const next = () => { if (!started.current) started.current = Date.now(); if (need) setHint(String(need)); else to(step + 1); };
  const field = <K extends keyof Me>(k: K, v: Me[K]) => { setMe((m) => ({ ...m, [k]: v })); if (errs[k]) setErrs((e) => ({ ...e, [k]: undefined })); };

  const plan = () => [
    `Needs: ${wants.join(", ")}`,
    ...chosen.map((w) => { const p = w.parts.filter((x) => parts.includes(`${w.t}: ${x}`)); return p.length ? `${w.t}: ${p.join(", ")}` : ""; }),
    `Business: ${[biz, size].filter(Boolean).join(", ")}`,
    from && `Starting point: ${from}`,
    `Timing: ${when}`,
    me.notes.trim() && `\nNotes: ${me.notes.trim()}`,
  ].filter(Boolean).join("\n");

  const send = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (state === "sending") return;
    const e: typeof errs = {};
    if (me.name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(me.email.trim())) e.email = "Please enter a valid email address.";
    if (me.phone.trim() && !/^[+\d][\d\s().+-]{6,}$/.test(me.phone.trim())) e.phone = "Please check the phone number, or leave it empty.";
    if (!me.consent) e.consent = "Please confirm we may contact you about your request.";
    setErrs(e);
    const first = Object.keys(e)[0];
    if (first) { document.getElementById(`es-${first}`)?.focus(); return; }
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ source: "estimator", name: me.name, email: me.email, phone: me.phone, company: me.company, services: Array.from(new Set(chosen.map((w) => w.service))), details: plan(), timeline: when, budget: "", consent: true, website: me.website, elapsedMs: Date.now() - (started.current || Date.now()) }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; ticket?: string; error?: string };
      moved.current = true;
      if (res.ok && data.ok) { setMsg(data.ticket ?? ""); setState("sent"); }
      else { setMsg(data.error || "Your request could not be sent."); setState("error"); }
    } catch { setMsg("There was a network problem, so your request was not sent."); setState("error"); }
  };
  const restart = () => { moved.current = true; setStep(0); setWants([]); setParts([]); setBiz(""); setSize(""); setFrom(""); setWhen(""); setMe(NOBODY); setState("idle"); started.current = 0; };
  const mail = `mailto:${SITE.email}?subject=${encodeURIComponent("Estimate request")}&body=${encodeURIComponent(`Name: ${me.name}\nEmail: ${me.email}${me.phone ? `\nPhone: ${me.phone}` : ""}\n\n${plan()}`)}`;
  const done = state === "sent";

  const input = (k: "name" | "email" | "phone" | "company", label: string, extra: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className={`field${errs[k] ? " has-err" : ""}`}>
      <label htmlFor={`es-${k}`}>{label}</label>
      <input id={`es-${k}`} value={me[k]} onChange={(e) => field(k, e.target.value)} aria-invalid={!!errs[k]} aria-describedby={errs[k] ? `es-${k}-err` : undefined} enterKeyHint="next" {...extra} />
      {errs[k] && <p className="field__err" id={`es-${k}-err`}>{errs[k]}</p>}
    </div>
  );

  return (
    <section className="n-band n-dark n-band--fog n-est" id="estimate" data-sec="" aria-labelledby="est-h">
      <div className="n-bg" data-scene=""><Fog id={photo} mirror={mirror} /><Wire jog={[30, 78]} cross={60} /></div>
      <div className="n-wrap n-band__in">
        <Head id="est-h" title="Build your estimate." lede="Choose what you need in five short steps. We reply by email with a clear scope and a written price." />
        <Glass className="n-panel e">
          <ol className="e-rail" aria-label="Your plan so far">
            {STEPS.map((s, i) => {
              const ok = done || i < step;
              return (
                <li key={s} className={ok ? "is-done" : i === step ? "is-now" : ""} aria-current={!done && i === step ? "step" : undefined}>
                  <i aria-hidden="true" />
                  {ok && !done ? <button type="button" onClick={() => to(i)}>{s}<span className="sr-only">, change</span></button> : <b>{s}</b>}
                  {answers[i] && <p>{answers[i]}</p>}
                </li>
              );
            })}
          </ol>
          <div className="e-main" key={done ? "done" : step}>
            {done ? (
              <div className="e-done" role="status">
                <Tick />
                <h3 ref={top} tabIndex={-1}>We have your plan.</h3>
                <p>{msg && <>Your reference is <strong>{msg}</strong>. </>}A confirmation is on its way to your inbox. We’ll reply with a scope and price, usually within one business day.</p>
                <button type="button" className="gx-flat" onClick={restart}>Start another</button>
              </div>
            ) : (
              <>
                <p className="e-count">{step + 1} of {STEPS.length}</p>
                <h3 ref={top} tabIndex={-1}>{["What do you need?", "What should it do?", "Tell us about the business.", "When do you need it?", "Where should we send it?"][step]}</h3>
                {step === 0 && <Choice name="What do you need?" big many items={WANTS} value={wants} onPick={(t) => { setHint(""); setWants((w) => toggle(w, t)); }} />}
                {step === 1 && chosen.map((w) => (
                  <div className="e-part" key={w.t}><p>{w.t}</p>
                    <Choice name={w.t} many items={w.parts.map((t) => ({ t }))} value={w.parts.filter((p) => parts.includes(`${w.t}: ${p}`))} onPick={(t) => setParts((p) => toggle(p, `${w.t}: ${t}`))} />
                  </div>
                ))}
                {step === 2 && <>
                  <div className="e-part"><p>What kind of business is it?</p><Choice name="Kind of business" items={[...SECTORS.filter((x) => x !== "Small businesses"), "Something else"].map((t) => ({ t }))} value={[biz]} onPick={(t) => { setHint(""); setBiz(t); }} /></div>
                  <div className="e-part"><p>How big is the team?</p><Choice name="Team size" items={SIZES.map((t) => ({ t }))} value={[size]} onPick={setSize} /></div>
                  <div className="e-part"><p>Where are you now?</p><Choice name="Starting point" items={STARTS.map((t) => ({ t }))} value={[from]} onPick={setFrom} /></div>
                </>}
                {step === 3 && <Choice name="When do you need it?" big items={TIMELINES.map((t) => ({ t }))} value={[when]} onPick={(t) => { setHint(""); setWhen(t); }} />}
                {step === 4 && (
                  <form className="cform" noValidate onSubmit={send} onKeyDown={enterNext} id="es-form">
                    {state === "error" && <div className="form-alert" role="alert"><p><strong>Not sent.</strong> {msg}</p><div className="form-alert__actions"><a className="gx-flat" href={mail}>Email it instead</a><a className="gx-flat" href={SITE.phoneHref}>Call {SITE.phone}</a></div></div>}
                    <div className="cform__row">{input("name", "Name *", { autoComplete: "name", autoCapitalize: "words", maxLength: 120, required: true })}{input("email", "Email *", { type: "email", autoComplete: "email", maxLength: 200, required: true })}</div>
                    <div className="cform__row">{input("phone", "Phone", { type: "tel", autoComplete: "tel", maxLength: 40 })}{input("company", "Company", { autoComplete: "organization", maxLength: 160 })}</div>
                    <div className="field"><label htmlFor="es-notes">Anything else?</label><textarea id="es-notes" rows={3} maxLength={3000} value={me.notes} onChange={(e) => field("notes", e.target.value)} /></div>
                    <div className="hp" aria-hidden="true"><label htmlFor="es-website">Website</label><input id="es-website" tabIndex={-1} autoComplete="off" value={me.website} onChange={(e) => field("website", e.target.value)} /></div>
                    <div className={`field${errs.consent ? " has-err" : ""}`}>
                      <label className="consent" htmlFor="es-consent"><input id="es-consent" type="checkbox" checked={me.consent} onChange={(e) => field("consent", e.target.checked)} aria-invalid={!!errs.consent} aria-describedby={errs.consent ? "es-consent-err" : undefined} /><span>ARKA may use these details to reply to my request, as described in the <a href="/privacy">privacy policy</a>. *</span></label>
                      {errs.consent && <p className="field__err" id="es-consent-err">{errs.consent}</p>}
                    </div>
                  </form>
                )}
                <div className="e-nav">
                  {step > 0 && <button type="button" className="gx-flat" onClick={() => to(step - 1)}>Back</button>}
                  {step < 4 ? <button type="button" className="n-solid" onClick={next}>Next</button> : <button type="submit" form="es-form" className="n-solid" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Get my estimate"}</button>}
                  <p role="status">{hint}</p>
                </div>
              </>
            )}
          </div>
        </Glass>
      </div>
    </section>
  );
}
