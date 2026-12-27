/* On a phone keyboard the return key moves to the next field instead of sending
   a half-filled form. With a real keyboard, Enter still submits. */
export function enterNext(e: React.KeyboardEvent<HTMLFormElement>) {
  const el = e.target as HTMLElement;
  if (e.key !== "Enter" || e.nativeEvent.isComposing || !(el instanceof HTMLInputElement) || el.type === "checkbox") return;
  if (!window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;
  e.preventDefault();
  const all = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("input:not([tabindex='-1']):not([type=checkbox]):not([type=radio]), select, textarea"));
  const next = all[all.indexOf(el) + 1];
  if (next) next.focus(); else el.blur();
}
