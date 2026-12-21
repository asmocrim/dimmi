'use client'

import { useState } from 'react'

export function EmbedCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="grid gap-2">
      <pre className="overflow-x-auto rounded-xl bg-ink p-4 text-[13px] leading-relaxed text-paper">{code}</pre>
      <button
        type="button"
        className="btn w-fit"
        onClick={async () => {
          await navigator.clipboard.writeText(code)
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
        }}
      >
        {copied ? 'Kopiert ✓' : 'Code kopieren'}
      </button>
    </div>
  )
}
