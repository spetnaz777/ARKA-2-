/* ARKA's machined parts: chamfered plates, a light tube, a dial and a porthole,
   and the forest capsule. The metal is drawn once as pictures (public/media/metal);
   only the light, the dial and the view behind the glass move, and they only
   move and fade. Everything etched on them is real: the barcode reads
   ARKALEGION.COM and the raised dots spell ARKA. */
import { useEffect, useState } from "react";
import { PHONE_HREF } from "../home/content";
import { Glass } from "./glass";
import { photoVars } from "./photo";

/** Sits beside the steps: the tube fills and the dial turns as you go through them. */
export function Console({ photo = 12 }: { photo?: number }) {
  return (
    <div className="hw hw--console" aria-hidden="true" data-lazy="" style={photoVars(photo)}>
      <span className="hw-hole"><i /></span>
      <span className="hw-plate" />
      <span className="hw-dial"><i /></span>
      <span className="hw-glow" />
      <span className="hw-tube"><i /></span>
    </div>
  );
}

/** Slides out of the right edge of the screen beside a heading. */
export function EdgePlate() {
  return <div className="hw hw--edge" aria-hidden="true" data-lazy=""><span className="hw-plate" /></div>;
}

export function NamePlate() {
  return <div className="hw hw--name" aria-hidden="true" data-lazy=""><span className="hw-plate" /></div>;
}

/** The forest, closer, through a round lens in a glass capsule, with Toronto's own time. */
export function Capsule({ photo }: { photo: number }) {
  const [now, setNow] = useState<[string, string]>(["\u00a0", "\u00a0"]);
  useEffect(() => {
    const f = (o: Intl.DateTimeFormatOptions) => new Date().toLocaleString("en-GB", { timeZone: "America/Toronto", ...o });
    const read = () => setNow([f({ day: "numeric", month: "long" }), f({ hour: "2-digit", minute: "2-digit" })]);
    read();
    const t = window.setInterval(read, 20000);
    return () => window.clearInterval(t);
  }, []);
  return (
    <Glass className="cap">
      <span className="cap__lens" aria-hidden="true" data-lazy="" style={photoVars(photo)}><i /></span>
      <div className="cap__t">
        <small>Talk to a person</small>
        <b>Toronto</b>
        <span className="cap__now" suppressHydrationWarning>{now[0]}<i aria-hidden="true" />{now[1]}</span>
        <span className="cap__go">
          <a href={PHONE_HREF}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg><span>Call</span></a>
          <a href="/contact#form-h"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 6h16v12H4zM4 7l8 6 8-6" /></svg><span>Write</span></a>
        </span>
      </div>
    </Glass>
  );
}
