'use client'

declare global {
  interface Window {
    Dimmi?: { open: () => void; close: () => void }
  }
}

/** Opens the live Dimmi bubble on this page (loaded from /widget.js). */
export function OpenChat({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.Dimmi?.open()}>
      {children}
    </button>
  )
}
