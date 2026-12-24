export function Monogram() {
  return (
    <svg className="monogram" aria-hidden="true" viewBox="0 0 76 42" fill="currentColor">
      <path d="M0 39h2c2.6 0 3.7-1.6 5.2-5.4L20 1h2.1l15 34.8L35 41h-2L18.3 7.9 8.2 34C6.9 37.4 8.5 39 13 39v1.5H0Zm10.6-12.8h17v1.7h-17Z" />
      <path d="M33 41 44 13.3 39.4 3h-4V1.3h16.3V3h-4.5L59 31.2l8-22.5C68.6 4.5 67 3 62.6 3V1.3H76V3c-3.6 0-5 1.5-6.7 6L57.6 41h-2L45.1 16 35 41Z" />
    </svg>
  )
}

export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 0c.9 9 3 11 12 12-9 .9-11.1 3-12 12C11.1 15 9 12.9 0 12 9 11 11.1 9 12 0Z"/>
    </svg>
  )
}

export function Globe() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.25" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" /><ellipse cx="12" cy="12" rx="4.4" ry="10" />
      <path d="M2 12h20M4.5 5.5q7.5 4.5 15 0M4.5 18.5q7.5-4.5 15 0" />
    </svg>
  )
}

export function Tiles() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <rect x="1" y="1" width="5.7" height="5.7" rx="1" /><rect x="9.3" y="1" width="5.7" height="5.7" rx="1" />
      <rect x="1" y="9.3" width="5.7" height="5.7" rx="1"/><rect x="9.3" y="9.3" width="5.7" height="5.7" rx="1"/>
    </svg>
  )
}
