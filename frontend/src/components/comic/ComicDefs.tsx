import { ME_BASE, ME_DEFS } from "./meArt";
import { DOG_SYMBOL } from "./art";

/**
 * Shared SVG definitions: the traced portrait body, its patterns and clip paths,
 * and the dog. Rendered once per page; everything else references it with <use>.
 * Pages that only need the dog (the blog) pass portrait={false} to skip ~60KB.
 * (A zero-size SVG, not display:none, so patterns and clip paths stay resolvable.)
 */
export default function ComicDefs({ portrait = true }: { portrait?: boolean }) {
  const me = portrait ? `${ME_DEFS}<g id="me-base">${ME_BASE}</g>` : "";
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      focusable="false"
      style={{ position: "absolute", overflow: "hidden" }}
      dangerouslySetInnerHTML={{ __html: `<defs>${me}${DOG_SYMBOL}</defs>` }}
    />
  );
}
