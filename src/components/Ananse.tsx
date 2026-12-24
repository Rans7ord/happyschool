// Placeholder artwork until the character design is approved.
export function Ananse({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="-135 -115 270 260" role="img" aria-label="Ananse the spider">
      <path
        fill="none"
        stroke="#3b2163"
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M-55 25Q-105 5-118 50M-50 48Q-100 50-105 100M-35 65Q-72 85-66 128M55 25Q105 5 118 50M50 48Q100 50 105 100M35 65Q72 85 66 128M-14 74Q-28 100-24 128M14 74Q28 100 24 128"
      />
      <ellipse cy="55" rx="50" ry="38" fill="#4c2a80" />
      <circle cy="-5" r="76" fill="#6b3fa8" stroke="#3b2163" strokeWidth="3" />
      <path d="M-62-49Q0-125 62-49Q0-68-62-49Z" fill="#f2a93b" />
      <path d="M-44-68Q0-90 44-68" fill="none" stroke="#1f8a5b" strokeWidth="8" />
      <path d="M-57-55Q0-74 57-55" fill="none" stroke="#c8372d" strokeWidth="6" />
      <circle cy="-93" r="9" fill="#c8372d" />
      <g className="blink">
        <g fill="#fff">
          <ellipse cx="-27" cy="-15" rx="23" ry="27" />
          <ellipse cx="27" cy="-15" rx="23" ry="27" />
        </g>
        <g fill="#241338">
          <circle cx="-23" cy="-12" r="13" />
          <circle cx="23" cy="-12" r="13" />
        </g>
        <g fill="#fff">
          <circle cx="-18" cy="-18" r="5" />
          <circle cx="28" cy="-18" r="5" />
        </g>
      </g>
      <g fill="#f27a9b">
        <ellipse cx="-48" cy="20" rx="11" ry="7" />
        <ellipse cx="48" cy="20" rx="11" ry="7" />
      </g>
      <path d="M-28 22Q0 62 28 22Z" fill="#241338" />
    </svg>
  );
}
