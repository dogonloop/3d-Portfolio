/**
 * The Dog With Headphones seal: Sahil's imprint, stamped on the cover,
 * the masthead and the colophon like a publisher's mark.
 */
export default function DogSeal({
  id,
  className,
  top = "APPROVED BY THE DOG WITH",
  bottom = "HEADPHONES AUTHORITY",
}: {
  id: string;
  className?: string;
  top?: string;
  bottom?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label={`${top} ${bottom}`.toLowerCase()}
    >
      <defs>
        <path id={`${id}-top`} d="M26 100A74 74 0 0 1 174 100" />
        <path id={`${id}-bot`} d="M18 100A82 82 0 0 0 182 100" />
      </defs>
      <circle cx="100" cy="100" r="96" fill="#fff" stroke="#17130f" strokeWidth="6" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="#d7263d" strokeWidth="2" />
      <circle cx="100" cy="100" r="62" fill="#f6c445" stroke="#17130f" strokeWidth="4" />
      <text className="comic" fontSize="17" fill="#17130f" letterSpacing="1.5">
        <textPath href={`#${id}-top`} startOffset="50%" textAnchor="middle">
          {top}
        </textPath>
      </text>
      <text className="comic" fontSize="17" fill="#17130f" letterSpacing="1.5">
        <textPath href={`#${id}-bot`} startOffset="50%" textAnchor="middle">
          {bottom}
        </textPath>
      </text>
      <text x="22" y="106" className="comic" fontSize="16" fill="#d7263d">
        ★
      </text>
      <text x="166" y="106" className="comic" fontSize="16" fill="#d7263d">
        ★
      </text>
      <use href="#dog" x="52" y="54" width="96" height="90" />
    </svg>
  );
}
