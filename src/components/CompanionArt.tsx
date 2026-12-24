// Placeholder drawing. Real layered art can replace it and keep the same option names.
export const OPTIONS = {
  bodyColor: ["teal", "orange", "purple", "green"],
  eyes: ["round", "happy", "sleepy"],
  mouth: ["smile", "open", "flat"],
  pattern: ["none", "stripes", "patches"],
};

export type Look = Record<keyof typeof OPTIONS, string>;

const COLORS: Record<string, string> = { teal: "#2a9d8f", orange: "#f4a261", purple: "#8e6bbf", green: "#6a994e" };

const FEATURES: Record<string, string> = {
  owl: "M55 70 50 25 90 52ZM145 70 150 25 110 52Z",
  "lion-cub": "M40 60a20 20 0 1 1 35-12ZM125 48a20 20 0 1 1 35 12Z",
  robot: "M97 55V25h6v30ZM90 15h20v14H90Z",
  alien: "M70 60 45 20l8-4 27 40ZM130 60l25-40-8-4-27 40Z",
  octopus: "M45 140q-30 30-5 45 0-20 30-25ZM155 140q30 30 5 45 0-20-30-25ZM85 165q-15 25 5 32l20-2q15-15 0-30Z",
  chameleon: "M65 58l10-28 12 22 13-30 13 30 12-22 10 28Z",
};

export function CompanionArt({ species, look }: { species: string; look: Look }) {
  const color = COLORS[look.bodyColor] ?? COLORS.teal;
  return (
    <svg viewBox="0 0 200 200" width="240" height="240" role="img" aria-label={`Your ${species}`}>
      <defs>
        <clipPath id="body">
          <circle cx="100" cy="112" r="62" />
        </clipPath>
      </defs>
      <path d={FEATURES[species]} fill={color} stroke="#1f2933" strokeWidth="2" />
      <circle cx="100" cy="112" r="62" fill={color} stroke="#1f2933" strokeWidth="3" />
      <g clipPath="url(#body)" fill="#fff" opacity="0.45">
        {look.pattern === "stripes" && <path d="M30 140h140v10H30ZM30 162h140v10H30ZM30 60h140v10H30Z" />}
        {look.pattern === "patches" && (
          <>
            <circle cx="55" cy="90" r="16" />
            <circle cx="150" cy="135" r="20" />
            <circle cx="85" cy="166" r="12" />
          </>
        )}
      </g>
      <g stroke="#1f2933" strokeWidth="5" strokeLinecap="round" fill="none">
        {look.eyes === "round" && <path d="M78 100h.1M122 100h.1" strokeWidth="18" />}
        {look.eyes === "happy" && <path d="M68 104q10-16 20 0M112 104q10-16 20 0" />}
        {look.eyes === "sleepy" && <path d="M68 100h20M112 100h20" />}
        {look.mouth === "smile" && <path d="M80 132q20 22 40 0" />}
        {look.mouth === "open" && <ellipse cx="100" cy="138" rx="13" ry="11" fill="#1f2933" />}
        {look.mouth === "flat" && <path d="M84 138h32" />}
      </g>
    </svg>
  );
}
