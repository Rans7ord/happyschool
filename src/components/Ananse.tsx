// Placeholder artwork until the character design is approved.
export function Ananse({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" role="img" aria-label="Ananse the spider">
      <g fill="none" stroke="#2b1a3f" strokeWidth="9" strokeLinecap="round">
        <path d="M70 110 30 90 18 112M68 128 26 128 16 156M74 144 44 164 42 190M86 152 74 178 80 196" />
        <path d="M130 110 170 90 182 112M132 128 174 128 184 156M126 144 156 164 158 190M114 152 126 178 120 196" />
      </g>
      <circle cx="100" cy="112" r="50" fill="#4a2d6b" />
      <path d="M62 80Q100 40 138 80Z" fill="#f2a93b" />
      <circle cx="82" cy="104" r="15" fill="#fff" />
      <circle cx="118" cy="104" r="15" fill="#fff" />
      <circle cx="85" cy="106" r="7" fill="#2b1a3f" />
      <circle cx="115" cy="106" r="7" fill="#2b1a3f" />
      <path d="M80 132Q100 150 120 132" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
