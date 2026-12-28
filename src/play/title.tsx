export function TitleArt() {
  return <svg viewBox="0 0 320 260" role="img" aria-label="">
    <defs>
      <radialGradient id="cone" cx="0" cy=".5" r="1"><stop offset="0" stopColor="#d8fff6" stopOpacity=".7" /><stop offset="1" stopColor="#d8fff6" stopOpacity="0" /></radialGradient>
      <linearGradient id="crys" x1="0" x2="1"><stop offset="0" stopColor="#ff9ff3" /><stop offset="1" stopColor="#7b5cff" /></linearGradient>
    </defs>
    <path d="M0 0h320v60c-30 10-50-14-80 8s-50 30-80 6-60-4-90 12S20 70 0 64z" fill="#0d2a33" />
    <path d="M0 260h320v-56c-24-14-56 10-80-6s-46-20-74 0-54 14-84 2-58 8-82 0z" fill="#0d2a33" />
    <path d="M0 64c20 6 40 22 70 2s60-26 90-12 56 4 80-14 50 2 80-8" stroke="#3fffd0" strokeWidth="3" fill="none" opacity=".8" />
    <path d="M0 204c24 8 58-12 82-2s56-2 84-2 52 16 74 6 56-8 80 6" stroke="#3fffd0" strokeWidth="3" fill="none" opacity=".8" />
    <path d="M150 130 L320 70 L320 190 Z" fill="url(#cone)" />
    <g transform="translate(120 130) rotate(-8)">
      <ellipse cx="0" cy="-20" rx="34" ry="5" fill="#d8fff6" opacity=".5" />
      <rect x="-30" y="-14" width="60" height="26" rx="13" fill="var(--signal)" stroke="#06161b" strokeWidth="4" />
      <circle cx="16" cy="-1" r="7" fill="#d8fff6" stroke="#06161b" strokeWidth="3" />
      <path d="M-20 12l-8 12M20 12l8 12" stroke="#06161b" strokeWidth="4" strokeLinecap="round" />
    </g>
    <g transform="translate(250 200)"><path d="M0-22l12 22-12 22-12-22z" fill="url(#crys)" /></g>
    <g transform="translate(60 40) scale(.7)"><path d="M0-22l12 22-12 22-12-22z" fill="url(#crys)" /></g>
  </svg>;
}
