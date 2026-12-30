export default function Worksite() {
  return (
    <div className="site" aria-hidden="true">
    <svg viewBox="0 0 1000 260">
      <path d="M0 260V225H1000V260Z" fill="#8a4f2b"/>
      <g className="dumper">
        <path d="M0 120H130L112 180H25Z" fill="#f2b21b"/><path d="M135 110H175L190 145V180H135Z" fill="#f2b21b"/>
        <rect x="146" y="120" width="26" height="24" fill="#cdefff"/><rect x="10" y="175" width="180" height="14" fill="#20130d"/>
        <circle cx="45" cy="200" r="25" fill="#20130d"/><circle cx="155" cy="200" r="25" fill="#20130d"/>
      </g>
      <rect x="30" y="195" width="180" height="30" rx="15" fill="#20130d"/>
      <path d="M50 195V140H105L120 170H190V195Z" fill="#e89b0c"/><rect x="62" y="150" width="36" height="28" fill="#cdefff"/>
      <g className="boom">
        <path d="M165 175L250 60L275 75L190 185Z" fill="#e89b0c" stroke="#20130d" strokeWidth="3"/>
        <g className="stick">
          <path d="M255 60L325 150L308 162L245 75Z" fill="#f2b21b" stroke="#20130d" strokeWidth="3"/>
          <path d="M305 145L355 155L340 195L300 180Z" fill="#20130d"/>
        </g>
      </g>
    </svg>
    </div>
  )
}
