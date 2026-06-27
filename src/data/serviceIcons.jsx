function SoftwareIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20,14 8,32 20,50" />
      <polyline points="44,14 56,32 44,50" />
      <line x1="20" y1="32" x2="26" y2="32" />
      <line x1="38" y1="32" x2="44" y2="32" />
      <circle cx="20" cy="14" r="2" fill="currentColor" stroke="none" />
      <circle cx="20" cy="50" r="2" fill="currentColor" stroke="none" />
      <circle cx="44" cy="14" r="2" fill="currentColor" stroke="none" />
      <circle cx="44" cy="50" r="2" fill="currentColor" stroke="none" />
      <circle cx="32" cy="32" r="4" style={{ fill: 'var(--accent)', stroke: 'none' }} />
      <circle cx="32" cy="22" r="2" fill="currentColor" stroke="none" />
      <circle cx="32" cy="42" r="2" fill="currentColor" stroke="none" />
      <line x1="32" y1="24" x2="32" y2="28" />
      <line x1="32" y1="36" x2="32" y2="40" />
    </svg>
  )
}

function WebIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <rect x="6" y="10" width="52" height="44" />
      <line x1="6" y1="22" x2="58" y2="22" />
      <circle cx="14" cy="16" r="2.5" style={{ fill: 'var(--accent)', stroke: 'none' }} />
      <circle cx="22" cy="16" r="2.5" fill="currentColor" stroke="none" />
      <circle cx="30" cy="16" r="2.5" fill="currentColor" stroke="none" />
      <line x1="6" y1="33" x2="58" y2="33" />
      <line x1="6" y1="44" x2="58" y2="44" />
      <line x1="25" y1="22" x2="25" y2="54" />
      <line x1="42" y1="22" x2="42" y2="54" />
    </svg>
  )
}

function MobileIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <rect x="8" y="8" width="22" height="48" />
      <line x1="8" y1="18" x2="30" y2="18" />
      <line x1="16" y1="51" x2="22" y2="51" />
      {/* Arcs centred at (30, 8) — quarter-circles sweeping clockwise */}
      <path d="M 30,16 A 8,8 0 0 1 38,8" />
      <path d="M 30,24 A 16,16 0 0 1 46,8" />
      <path d="M 30,32 A 24,24 0 0 1 54,8" style={{ stroke: 'var(--accent)' }} />
    </svg>
  )
}

function InfrastructureIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="14" width="20" height="8" />
      <rect x="4" y="26" width="20" height="8" />
      <rect x="4" y="38" width="20" height="8" />
      <circle cx="20" cy="18" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="20" cy="30" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="20" cy="42" r="1.5" fill="currentColor" stroke="none" />
      <line x1="24" y1="18" x2="34" y2="18" />
      <line x1="24" y1="30" x2="34" y2="30" />
      <line x1="24" y1="42" x2="34" y2="42" />
      <line x1="34" y1="18" x2="34" y2="42" />
      <line x1="34" y1="30" x2="41" y2="30" />
      <circle cx="46" cy="30" r="5" style={{ fill: 'var(--accent)', stroke: 'none' }} />
      <line x1="50" y1="27" x2="58" y2="18" />
      <line x1="50" y1="33" x2="58" y2="42" />
      <circle cx="58" cy="18" r="3" fill="currentColor" stroke="none" />
      <circle cx="58" cy="42" r="3" fill="currentColor" stroke="none" />
    </svg>
  )
}

function ProductDesignIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="8" y1="8" x2="8" y2="34" />
      <line x1="21" y1="8" x2="21" y2="34" />
      <line x1="34" y1="8" x2="34" y2="34" />
      <line x1="8" y1="8" x2="34" y2="8" />
      <line x1="8" y1="21" x2="34" y2="21" />
      <line x1="8" y1="34" x2="34" y2="34" />
      <circle cx="8" cy="8" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="21" cy="8" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="34" cy="8" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="8" cy="21" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="21" cy="21" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="34" cy="21" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="8" cy="34" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="21" cy="34" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="34" cy="34" r="1.5" fill="currentColor" stroke="none" />
      {/* Cursor triangle (right-angle pointer) */}
      <line x1="40" y1="40" x2="40" y2="58" />
      <line x1="40" y1="40" x2="58" y2="40" />
      <line x1="40" y1="58" x2="58" y2="40" />
      <circle cx="40" cy="40" r="2.5" style={{ fill: 'var(--accent)', stroke: 'none' }} />
    </svg>
  )
}

function DataAiIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="10" y1="54" x2="10" y2="8" />
      <line x1="10" y1="54" x2="56" y2="54" />
      <polyline points="16,46 24,36 32,40 40,28 48,20 56,12" />
      <circle cx="16" cy="46" r="2.5" fill="currentColor" stroke="none" />
      <circle cx="24" cy="36" r="2.5" fill="currentColor" stroke="none" />
      <circle cx="32" cy="40" r="2.5" fill="currentColor" stroke="none" />
      <circle cx="40" cy="28" r="2.5" fill="currentColor" stroke="none" />
      <circle cx="48" cy="20" r="2.5" fill="currentColor" stroke="none" />
      <circle cx="56" cy="12" r="4" style={{ fill: 'var(--accent)', stroke: 'none' }} />
      <line x1="7" y1="22" x2="10" y2="22" />
      <line x1="7" y1="38" x2="10" y2="38" />
      <line x1="24" y1="54" x2="24" y2="57" />
      <line x1="40" y1="54" x2="40" y2="57" />
      <line x1="56" y1="54" x2="56" y2="57" />
    </svg>
  )
}

const ICON_MAP = {
  software: SoftwareIcon,
  web: WebIcon,
  mobile: MobileIcon,
  infrastructure: InfrastructureIcon,
  'product-design': ProductDesignIcon,
  'data-ai': DataAiIcon,
}

export function ServiceIcon({ slug, lg = false }) {
  const Icon = ICON_MAP[slug]
  if (!Icon) return null
  return (
    <div className={`svc-icon${lg ? ' svc-icon--lg' : ''}`}>
      <Icon />
    </div>
  )
}
