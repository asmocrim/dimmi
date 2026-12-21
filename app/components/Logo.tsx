// A mint speech bubble + the "dimmi" wordmark. "Dimmi" is Italian for "tell me".
// Logo D (chosen by Anton 21 Dec 2026): two bubbles, a visitor asks (Sonne, back) and Dimmi answers (Minze, front).
export function Mark({
  size = 30,
  color = '#3DDC97',
  dots = '#0F2E2A',
  back = '#FFC94A',
  edge = '#F6F4EE',
}: {
  size?: number
  color?: string
  dots?: string
  back?: string
  edge?: string
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M20 2c-6 0-10.5 4-10.5 9 0 5 4.5 9 10.5 9 1 0 2-.1 2.9-.4L28 22l-1-4.6c2.2-1.6 3.5-3.9 3.5-6.4 0-5-4.5-9-10.5-9z" fill={back} />
      <path d="M12.5 9.5C6.7 9.5 2 13.6 2 18.6c0 2.7 1.4 5.2 3.6 6.9L4.6 30.5l5.3-2.6c.8.2 1.7.3 2.6.3 5.8 0 10.5-4.1 10.5-9.1s-4.7-10.1-10.5-10.1z" fill={color} stroke={edge} strokeWidth="1.6" />
      <circle cx="8.5" cy="19" r="1.6" fill={dots} />
      <circle cx="12.6" cy="19" r="1.6" fill={dots} />
      <circle cx="16.7" cy="19" r="1.6" fill={dots} />
    </svg>
  )
}

export function Logo({ size = 28, light = false }: { size?: number; light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-[0.3em] font-display font-extrabold leading-none" style={{ fontSize: size, letterSpacing: '-0.04em', color: light ? '#F6F4EE' : '#0F2E2A' }} role="img" aria-label="Dimmi">
      <Mark size={size * 1.15} edge={light ? '#0F2E2A' : '#F6F4EE'} />
      <span aria-hidden="true">dimmi</span>
    </span>
  )
}
