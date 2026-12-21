'use client'

import { useEffect, useRef, useState } from 'react'
import { Mark } from '@/app/components/Logo'

type Msg = { role: 'user' | 'assistant'; content: string; error?: boolean }
type Saved = { conversationId: string | null; messages: Msg[] }

function textColor(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex)
  if (!m) return '#fff'
  const n = parseInt(m[1], 16)
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 > 0.6 ? '#0F2E2A' : '#fff'
}

// Storage can be blocked in third-party iframes: then the chat simply starts fresh each time.
const store = {
  get(k: string) {
    try {
      return localStorage.getItem(k)
    } catch {
      return null
    }
  },
  set(k: string, v: string) {
    try {
      localStorage.setItem(k, v)
    } catch {}
  },
}

function visitorId() {
  let id = store.get('dimmi:v')
  if (!id) {
    id = crypto.randomUUID()
    store.set('dimmi:v', id)
  }
  return id
}

/** Plain text with clickable links. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+)/g)
  return (
    <>
      {parts.map((p, i) =>
        /^https?:\/\//.test(p) ? (
          <a key={i} href={p} target="_blank" rel="noopener noreferrer" className="underline break-all">
            {p}
          </a>
        ) : /@/.test(p) && i % 2 === 1 ? (
          <a key={i} href={`mailto:${p}`} className="underline">
            {p}
          </a>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  )
}

export function ChatWindow(props: { siteKey: string; name: string; greeting: string; color: string; du: boolean; embed: boolean; pageUrl: string | null }) {
  const { siteKey, name, greeting, color, du, embed } = props
  const fg = textColor(color)
  const storeKey = `dimmi:${siteKey}`
  const [messages, setMessages] = useState<Msg[]>([])
  const [conversationId, setConversationId] = useState<string | null>(null)
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [form, setForm] = useState(false)
  const [sent, setSent] = useState(false)
  const [formError, setFormError] = useState('')
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const pageUrl = props.pageUrl ?? (embed ? null : typeof window !== 'undefined' ? window.location.href : null)

  useEffect(() => {
    const raw = store.get(storeKey)
    if (!raw) return
    try {
      const saved = JSON.parse(raw) as Saved
      // Restoring from storage after mount, so the server render stays empty.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMessages(saved.messages.slice(-40))
      setConversationId(saved.conversationId)
    } catch {}
  }, [storeKey])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, busy, form])

  function persist(next: Msg[], conv: string | null) {
    store.set(storeKey, JSON.stringify({ conversationId: conv, messages: next.filter((m) => !m.error) } satisfies Saved))
  }

  async function send(e?: React.FormEvent) {
    e?.preventDefault()
    const text = input.trim()
    if (!text || busy) return
    const next: Msg[] = [...messages.filter((m) => !m.error), { role: 'user', content: text }]
    setMessages(next)
    setInput('')
    setBusy(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ key: siteKey, conversationId, visitorId: visitorId(), pageUrl, message: text }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Fehler')
      const done: Msg[] = [...next, { role: 'assistant', content: data.reply }]
      setMessages(done)
      setConversationId(data.conversationId)
      if (data.leadSaved) setSent(true)
      persist(done, data.conversationId)
    } catch (err) {
      setMessages([...next, { role: 'assistant', content: err instanceof Error ? err.message : 'Fehler', error: true }])
    } finally {
      setBusy(false)
      inputRef.current?.focus()
    }
  }

  async function sendLead(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    setBusy(true)
    setFormError('')
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ key: siteKey, conversationId, visitorId: visitorId(), pageUrl, ...Object.fromEntries(f) }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Fehler')
      setSent(true)
      setForm(false)
      const done: Msg[] = [...messages, { role: 'assistant', content: `Danke! ${name} hat ${du ? 'deine' : 'Ihre'} Anfrage bekommen und meldet sich bald.` }]
      setMessages(done)
      persist(done, conversationId)
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Fehler')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={`flex flex-col bg-white ${embed ? 'h-dvh' : 'mx-auto h-dvh max-w-lg sm:my-6 sm:h-[calc(100dvh-3rem)] sm:overflow-hidden sm:rounded-3xl sm:border sm:border-line'}`}>
      <header className="flex items-center gap-3 px-4 py-3.5" style={{ background: color, color: fg }}>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15">
          <Mark size={26} color={fg === '#fff' ? '#fff' : '#0F2E2A'} dots={color} edge={color} back={fg === '#fff' ? 'rgba(255,255,255,.55)' : 'rgba(15,46,42,.45)'} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-[17px] font-bold leading-tight">{name}</p>
          <p className="text-[13px] opacity-80">Antwortet sofort, rund um die Uhr</p>
        </div>
        {embed && (
          <button
            type="button"
            aria-label="Chat schliessen"
            onClick={() => window.parent.postMessage({ dimmi: 'close' }, '*')}
            className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/15"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        )}
      </header>

      <div ref={listRef} className="flex flex-1 flex-col gap-2.5 overflow-y-auto bg-[#F7F7F4] px-4 py-4" aria-live="polite">
        <p className="self-center rounded-full bg-white px-3 py-1 text-center text-[12px] text-muted">
          KI-Assistent von {name}. Antworten können Fehler enthalten.
        </p>
        <Bubble>{greeting}</Bubble>
        {messages.map((m, i) =>
          m.role === 'user' ? (
            <p key={i} className="max-w-[85%] self-end whitespace-pre-wrap rounded-[18px_18px_4px_18px] px-3.5 py-2.5 text-[15px] leading-snug" style={{ background: color, color: fg }}>
              {m.content}
            </p>
          ) : (
            <Bubble key={i} error={m.error}>
              <Rich text={m.content} />
            </Bubble>
          ),
        )}
        {busy && !form && (
          <p className="flex gap-1 self-start rounded-[18px_18px_18px_4px] bg-white px-4 py-3.5 shadow-sm" aria-label="Schreibt …">
            {[0, 1, 2].map((d) => (
              <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-muted/60" style={{ animationDelay: `${d * 0.15}s` }} />
            ))}
          </p>
        )}
        {form && (
          <form onSubmit={sendLead} className="grid gap-2 rounded-2xl bg-white p-4 shadow-sm">
            <p className="text-sm font-semibold">{du ? 'Hinterlass deine Kontaktdaten' : 'Hinterlassen Sie Ihre Kontaktdaten'}, {name} meldet sich.</p>
            <input className="input text-sm" name="name" placeholder="Name" required maxLength={120} autoComplete="name" />
            <input className="input text-sm" name="email" type="email" placeholder="E-Mail" maxLength={200} autoComplete="email" />
            <input className="input text-sm" name="phone" type="tel" placeholder="Telefon (optional)" maxLength={40} autoComplete="tel" />
            <textarea className="input text-sm" name="message" placeholder="Worum geht es?" rows={3} maxLength={2000} />
            {formError && <p className="text-sm text-danger">{formError}</p>}
            <input name="website" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="flex gap-2">
              <button className="btn flex-1" disabled={busy} style={{ background: color, color: fg }}>
                Senden
              </button>
              <button type="button" className="btn-light" onClick={() => setForm(false)}>
                Abbrechen
              </button>
            </div>
          </form>
        )}
      </div>

      <form onSubmit={send} className="border-t border-line bg-white px-3 pb-2 pt-3">
        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) send(e)
            }}
            rows={1}
            maxLength={1000}
            placeholder={du ? 'Schreib deine Frage …' : 'Ihre Frage …'}
            aria-label="Nachricht"
            className="max-h-32 min-h-11 flex-1 resize-none rounded-2xl border border-line bg-[#F7F7F4] px-3.5 py-2.5 text-[15px] outline-none focus:border-ink/40"
          />
          <button
            disabled={busy || !input.trim()}
            aria-label="Senden"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full disabled:opacity-40"
            style={{ background: color, color: fg }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
        <div className="mt-2 flex items-center justify-between text-[12px] text-muted">
          {!sent ? (
            <button type="button" className="underline-offset-2 hover:underline" onClick={() => setForm(true)}>
              Kontakt hinterlassen
            </button>
          ) : (
            <span>Anfrage gesendet ✓</span>
          )}
          <span>
            <a href="https://dimmi.jimp.ai/datenschutz" target="_blank" rel="noopener noreferrer" className="hover:underline">
              Datenschutz
            </a>
            {' · '}
            <a href="https://dimmi.jimp.ai" target="_blank" rel="noopener noreferrer" className="hover:underline">
              Dimmi by jimp.ai
            </a>
          </span>
        </div>
      </form>
    </div>
  )
}

function Bubble({ children, error = false }: { children: React.ReactNode; error?: boolean }) {
  return (
    <p className={`max-w-[85%] self-start whitespace-pre-wrap rounded-[18px_18px_18px_4px] bg-white px-3.5 py-2.5 text-[15px] leading-snug shadow-sm ${error ? 'text-danger' : 'text-ink'}`}>
      {children}
    </p>
  )
}
