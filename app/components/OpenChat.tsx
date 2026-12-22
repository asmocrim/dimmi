'use client'

declare global {
  interface Window {
    Rondina?: { open: () => void; close: () => void }
  }
}

/** Opens the live Rondina bubble on this page (loaded from /widget.js). */
export function OpenChat({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.Rondina?.open()}>
      {children}
    </button>
  )
}
