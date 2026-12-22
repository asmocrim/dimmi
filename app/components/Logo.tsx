// Rondina by jimp.ai (renamed from Dimmi 22 Dec 2026; "rondina" = little swallow in Italian).
const BUBBLE = 'M16 3C8.8 3 3 8.3 3 14.8c0 3.4 1.6 6.5 4.2 8.6L6 29l6.1-2.9c1.2.3 2.5.5 3.9.5 7.2 0 13-5.3 13-11.8S23.2 3 16 3z'

// App icon / favicon mark: a mint bubble with an "r".
export function Mark({ size = 30, color = '#3DDC97', letter = '#0F2E2A' }: { size?: number; color?: string; letter?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d={BUBBLE} fill={color} />
      <rect x="11" y="10.4" width="3.2" height="11.6" rx="1.6" fill={letter} />
      <path d="M12.6 16.4c0-3.4 2.3-5.2 6.4-5.1" fill="none" stroke={letter} strokeWidth="3.2" strokeLinecap="round" />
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

// Final logo (Anton, 22 Dec 2026, option 1): the icon in front of a plain "rondina" wordmark.
export function Logo({ size = 28, light = false }: { size?: number; light?: boolean }) {
  return (
    <span
      className="inline-flex items-center gap-[0.3em] font-display font-extrabold leading-none"
      style={{ fontSize: size * 1.15, letterSpacing: '-0.04em', color: light ? '#F6F4EE' : '#0F2E2A' }}
      role="img"
      aria-label="Rondina"
    >
      <Mark size={Math.round(size * 1.15)} />
      <span aria-hidden="true">rondina</span>
    </span>
  )
}
