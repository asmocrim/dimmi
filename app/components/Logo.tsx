// Logo C (chosen by Anton 21 Dec 2026): the dots on the two i in "dimmi" are mint speech bubbles.
// "Dimmi" is Italian for "tell me".
const BUBBLE = 'M16 3C8.8 3 3 8.3 3 14.8c0 3.4 1.6 6.5 4.2 8.6L6 29l6.1-2.9c1.2.3 2.5.5 3.9.5 7.2 0 13-5.3 13-11.8S23.2 3 16 3z'

// App icon / favicon mark: a mint bubble with a "d".
export function Mark({ size = 30, color = '#3DDC97', letter = '#0F2E2A' }: { size?: number; color?: string; letter?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d={BUBBLE} fill={color} />
      <circle cx="14.6" cy="16.2" r="4.1" fill="none" stroke={letter} strokeWidth="3" />
      <rect x="18.2" y="7.6" width="3" height="12.8" rx="1.5" fill={letter} />
    </svg>
  )
}

// Neutral chat bubble with three dots, for the chat window and mockups of customer sites.
export function ChatIcon({ size = 30, color = '#3DDC97', dots = '#0F2E2A' }: { size?: number; color?: string; dots?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d={BUBBLE} fill={color} />
      <circle cx="10.6" cy="15" r="1.9" fill={dots} />
      <circle cx="16" cy="15" r="1.9" fill={dots} />
      <circle cx="21.4" cy="15" r="1.9" fill={dots} />
    </svg>
  )
}

function IDot() {
  return (
    <span className="relative inline-block">
      {'\u0131'}
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="absolute left-1/2 -translate-x-1/2"
        style={{ width: '0.42em', height: '0.42em', top: '-0.06em' }}
      >
        <path d={BUBBLE} fill="#3DDC97" />
      </svg>
    </span>
  )
}

export function Logo({ size = 28, light = false }: { size?: number; light?: boolean }) {
  return (
    <span
      className="inline-flex items-center font-display font-extrabold leading-none"
      style={{ fontSize: size * 1.15, letterSpacing: '-0.04em', color: light ? '#F6F4EE' : '#0F2E2A', paddingTop: '0.2em' }}
      role="img"
      aria-label="Dimmi"
    >
      <span aria-hidden="true">
        d<IDot />mm<IDot />
      </span>
    </span>
  )
}
