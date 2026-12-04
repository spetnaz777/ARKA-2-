/* The spine: one continuous rail running down the left gutter of every page.
   Each section contributes its slice of the rail plus a junction node where it
   begins; the section's label (.spine-at / .x-eyebrow) branches off the rail
   with a ring, so every line on the page points at something. Tone (black on
   light, white on dark) comes from the section's colour. Styles: redesign.css. */
export function Spine() {
  return (
    <span className="spine" aria-hidden="true">
      <span className="spine__rail" />
      <span className="spine__node" />
    </span>
  );
}
