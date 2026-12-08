import { ME_FACE, ME_W } from "./meArt";

/**
 * One drawn instance of the comic portrait, as SVG markup.
 * The traced body is shared (`#me-base`, defined once in <ComicDefs>); each instance
 * gets its own face layer so eyes, lids and brows can be animated per panel.
 * Expressions are CSS variables on the `.me` group: `--lid` (0 open .. 1 closed) and `--blink`.
 */
export function meMarkup(x: number, y: number, width: number, className = "") {
  const s = (width / ME_W).toFixed(4);
  return `<g class="me ${className}" transform="translate(${x} ${y}) scale(${s})"><use href="#me-base"/>${FACE}</g>`;
}

/**
 * Two independent eyelid layers per eye: `.me-lid` follows the expression (`--lid`)
 * and `.me-blink` follows blinks (`--blink`). Kept separate so a blink can never
 * leave the eyes stuck half-closed, and no CSS max() is needed.
 */
const FACE = ME_FACE.replace(
  /<g class="me-lid (me-lid-[lr])">([\s\S]*?)<\/g>/g,
  (lid, side: string, inner: string) => `${lid}<g class="me-blink ${side}">${inner}</g>`,
);

/** The site's dog, inked for print. Referenced as `<use href="#dog">`. */
export const DOG_SYMBOL = `<symbol id="dog" viewBox="-2 -2 68 64">
  <g stroke="#17130f" stroke-width="1.6" stroke-linejoin="round">
    <rect class="dog-tail" x="47" y="35" width="17" height="4.5" rx="2.2" fill="#c97a25"/>
    <rect x="14" y="42" width="36" height="4" rx="1" fill="#8a8f98"/><rect x="18" y="30" width="28" height="14" rx="2" fill="#9aa0aa"/>
    <rect x="16" y="26" width="32" height="18" rx="9" fill="#e2963c"/>
    <path d="M12 10L22 22L14 26Z M52 10L42 22L50 26Z" fill="#c97a25"/>
    <circle cx="32" cy="24" r="16" fill="#e2963c"/>
    <path d="M18 16A14 14 0 0 1 46 16" stroke="#2b2b2b" stroke-width="3" fill="none"/>
    <circle cx="18" cy="20" r="4.5" fill="#2b2b2b"/><circle cx="46" cy="20" r="4.5" fill="#2b2b2b"/>
    <ellipse cx="32" cy="29" rx="8" ry="6" fill="#f2c98a"/>
    <rect x="20" y="40" width="6" height="6" rx="2" fill="#c97a25"/><rect x="38" y="40" width="6" height="6" rx="2" fill="#c97a25"/>
  </g>
  <ellipse cx="32" cy="29" rx="2.4" ry="1.8" fill="#241a12"/>
  <circle cx="26" cy="22" r="1.8" fill="#241a12"/><circle cx="38" cy="22" r="1.8" fill="#241a12"/>
</symbol>`;
