// A mint speech bubble + the "dimmi" wordmark. "Dimmi" is Italian for "tell me".
export function Mark({ size = 30, color = '#3DDC97', dots = '#0F2E2A' }: { size?: number; color?: string; dots?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 3C8.8 3 3 8.3 3 14.8c0 3.4 1.6 6.5 4.2 8.6L6 29l6.1-2.9c1.2.3 2.5.5 3.9.5 7.2 0 13-5.3 13-11.8S23.2 3 16 3z" fill={color} />
      <circle cx="10.6" cy="15" r="1.9" fill={dots} />
      <circle cx="16" cy="15" r="1.9" fill={dots} />
      <circle cx="21.4" cy="15" r="1.9" fill={dots} />
    </svg>
  )
}

export function Logo({ size = 28, light = false }: { size?: number; light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-[0.3em] font-display font-extrabold leading-none" style={{ fontSize: size, letterSpacing: '-0.04em', color: light ? '#F6F4EE' : '#0F2E2A' }} role="img" aria-label="Dimmi">
      <Mark size={size * 1.15} />
      <span aria-hidden="true">dimmi</span>
    </span>
  )
}
