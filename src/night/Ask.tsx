/* A working example of the AI receptionist: pick a business, ask it something,
   and the visit lands in the calendar. Scripted, runs in the page, sends
   nothing. Every detail in the answers is made up and labelled as such. */
import { useEffect, useRef, useState } from "react";
import { Glass } from "./glass";
import { Fog, Head, Tick } from "./kit";
import { Wire } from "./Wire";

type QA = { q: string; a: string; slot?: [string, string] };
const BUSINESSES: { name: string; hello: string; asks: QA[] }[] = [
  { name: "A clinic", hello: "Hi, you’ve reached the clinic. We’re closed right now, but I can help.", asks: [
    { q: "Can I get in tomorrow for back pain?", a: "Yes. There’s a physio opening at 10:30 tomorrow morning. I’ve held it for you.", slot: ["Physio, first visit", "Tomorrow, 10:30 am"] },
    { q: "Do you bill insurance directly?", a: "We do for most plans. Bring your card and the front desk will confirm your coverage." },
    { q: "I’d like to speak to a person.", a: "Of course. I’ve passed your message to the front desk and they’ll call you when they open at 8." },
  ] },
  { name: "A realtor", hello: "Hi, thanks for asking about the listing on Maple Street. What would you like to know?", asks: [
    { q: "Can I see it this weekend?", a: "Yes. Saturday at 2 is open, so I’ve booked you a private showing.", slot: ["Showing, Maple Street", "Saturday, 2:00 pm"] },
    { q: "Is there parking?", a: "There is. A single garage, plus one space on the driveway." },
    { q: "I also need to sell my place.", a: "Good to know. I’ve added that to your file so your agent can go over both on the call." },
  ] },
  { name: "Home services", hello: "Hi, thanks for calling. The crew is out on a job, so I’m taking requests.", asks: [
    { q: "My furnace stopped working.", a: "Sorry to hear it. A technician can be there between 4 and 6 today. You’re on the schedule.", slot: ["Furnace repair", "Today, 4 to 6 pm"] },
    { q: "Can you send me a quote?", a: "Yes. Send a photo and your postal code here, and the team will reply with a written quote." },
    { q: "Do you cover my area?", a: "We cover the whole city and the suburbs around it. What’s your postal code?" },
  ] },
  { name: "A restaurant", hello: "Hi, thanks for messaging. The kitchen’s busy, so I’m looking after bookings.", asks: [
    { q: "Table for four on Friday?", a: "Friday at 7:30 works. You’re booked for four by the window.", slot: ["Dinner for four", "Friday, 7:30 pm"] },
    { q: "Do you have vegan dishes?", a: "Yes, five of them, and most of the starters can be made vegan too." },
    { q: "Can you host a party of 30?", a: "We can. I’ve sent your details to the events manager, who will write back with a menu." },
  ] },
];

export function Ask() {
  const [b, setB] = useState(0);
  const [asked, setAsked] = useState<number[]>([0]);
  const [typing, setTyping] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const biz = BUSINESSES[b];
  const pick = (i: number) => { window.clearTimeout(timer.current); setTyping(false); setAsked([0]); setB(i); };
  const ask = (i: number) => {
    setAsked((x) => [...x, i]);
    setTyping(true);
    timer.current = window.setTimeout(() => setTyping(false), window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 950);
  };
  // the panel keeps its height, so only the latest exchanges stay in view
  const shown = asked.slice(-2);
  return (
    <section className="n-band n-dark n-band--fog n-ask" data-sec="" aria-labelledby="ask-h">
      <div className="n-bg" data-scene=""><Fog id="home:path" /><Wire jog={[20, 74]} cross={58} /></div>
      <div className="n-wrap n-band__in">
        <Head id="ask-h" title="Ask it something." lede="This is what your customers get when you can’t pick up. Choose a business and try a question." />
        <div className="n-band__body">
          <div className="n-pick" role="group" aria-label="Choose a business">
            {BUSINESSES.map((x, i) => <button key={x.name} type="button" aria-pressed={i === b} onClick={() => pick(i)}>{x.name}</button>)}
          </div>
          <Glass className="n-chat">
            <div className="n-chat__log" aria-live="polite" key={b}>
              {asked.length < 2 && <p className="n-in">{biz.hello}</p>}
              {shown.map((i) => {
                const wait = typing && i === asked[asked.length - 1];
                const { q, a, slot } = biz.asks[i];
                return [
                  <p key={`q${i}`} className="n-me">{q}</p>,
                  wait ? <p key={`w${i}`} className="n-in n-dots" aria-label="Writing a reply"><i /><i /><i /></p> : <p key={`a${i}`} className="n-in">{a}</p>,
                  slot && !wait ? <div key={`s${i}`} className="n-slot"><Tick /><span><b>{slot[0]}</b><small>{slot[1]}, in the calendar</small></span></div> : null,
                ];
              })}
            </div>
            <div className="n-asks" role="group" aria-label="Questions to try">
              {biz.asks.map((x, i) => !asked.includes(i) && <button key={x.q} type="button" disabled={typing} onClick={() => ask(i)}>{x.q}</button>)}
              {asked.length === biz.asks.length && !typing && <button type="button" onClick={() => pick(b)}>Start again</button>}
            </div>
          </Glass>
          <p className="n-small">An example with made-up details. Yours is trained on your own business.</p>
        </div>
      </div>
    </section>
  );
}
