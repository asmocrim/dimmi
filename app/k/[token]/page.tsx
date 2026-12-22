import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { EmbedCode } from '@/app/components/Embed'
import { Logo } from '@/app/components/Logo'
import { SettingsFields } from '@/app/components/settings'
import { db, monthStart, siteByToken, type Conversation, type Lead, type Message } from '@/lib/db'
import { env } from '@/lib/env'
import { importWebsite, saveSettings } from './actions'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Rondina', robots: { index: false } }

const when = (iso: string) =>
  new Date(iso).toLocaleString('de-CH', { timeZone: 'Europe/Zurich', day: 'numeric', month: 'numeric', year: '2-digit', hour: '2-digit', minute: '2-digit' })

const mailStatus = (s: string) =>
  s === 'sent' ? 'per E-Mail geschickt' : s === 'dry_run' ? 'nur hier gespeichert (E-Mail noch nicht eingerichtet)' : s === 'pending' ? 'wird geschickt' : `E-Mail fehlgeschlagen (${s.replace(/^failed: /, '')})`

// The customer's own page (secret link): embed code, leads, conversations, settings.
export default async function CustomerPage({ params, searchParams }: { params: Promise<{ token: string }>; searchParams: Promise<{ hinweis?: string }> }) {
  const { token } = await params
  const { hinweis } = await searchParams
  const site = await siteByToken(token)
  if (!site) notFound()

  const since = monthStart()
  const [convs, leads, monthMsgs, monthConvs] = await Promise.all([
    db().from('dimmi_conversations').select('*').eq('site_id', site.id).order('last_message_at', { ascending: false }).limit(30),
    db().from('dimmi_leads').select('*').eq('site_id', site.id).order('created_at', { ascending: false }).limit(50),
    db().from('dimmi_messages').select('id', { count: 'exact', head: true }).eq('site_id', site.id).eq('role', 'user').gte('created_at', since),
    db().from('dimmi_conversations').select('id', { count: 'exact', head: true }).eq('site_id', site.id).gte('created_at', since),
  ])
  const conversations = (convs.data ?? []) as Conversation[]
  const leadRows = (leads.data ?? []) as Lead[]
  const ids = conversations.map((c) => c.id)
  const { data: msgData } = ids.length
    ? await db().from('dimmi_messages').select('*').in('conversation_id', ids).order('id')
    : { data: [] as Message[] }
  const byConv = new Map<string, Message[]>()
  for (const m of (msgData ?? []) as Message[]) byConv.set(m.conversation_id, [...(byConv.get(m.conversation_id) ?? []), m])
  const leadConvs = new Set(leadRows.map((l) => l.conversation_id))

  const base = env.baseUrl()
  const code = `<script src="${base}/widget.js" data-key="${site.public_key}" async></script>`
  const stats = [
    ['Gespräche diesen Monat', monthConvs.count ?? 0],
    ['Fragen diesen Monat', `${monthMsgs.count ?? 0} / ${site.monthly_message_limit}`],
    ['Anfragen total', leadRows.length],
  ]

  return (
    <main className="mx-auto grid max-w-4xl gap-6 p-4 pb-20 sm:p-8">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <Logo size={26} />
        <a className="btn" href={`/chat/${site.public_key}`} target="_blank" rel="noopener">
          Chat testen
        </a>
      </header>
      <div>
        <h1 className="font-display text-3xl font-extrabold">{site.name}</h1>
        {!site.active && <p className="mt-2 rounded-xl bg-sun/40 p-3 text-sm">Der Chat ist pausiert. Schreib uns an anton@jimp.ai, um ihn wieder einzuschalten.</p>}
      </div>

      <section className="grid gap-3 sm:grid-cols-3">
        {stats.map(([label, value]) => (
          <div key={label} className="card p-5">
            <p className="text-sm text-muted">{label}</p>
            <p className="mt-1 font-display text-3xl font-extrabold">{value}</p>
          </div>
        ))}
      </section>

      <section className="card grid gap-4">
        <h2 className="h2">Anfragen</h2>
        {leadRows.length === 0 && <p className="text-sm text-muted">Noch keine Anfragen. Sobald jemand im Chat Kontaktdaten hinterlässt, steht es hier und kommt per E-Mail.</p>}
        <ul className="grid gap-3">
          {leadRows.map((l) => (
            <li key={l.id} className="rounded-2xl bg-mint-soft p-4 text-sm">
              <div className="flex flex-wrap justify-between gap-2">
                <p className="font-semibold">{l.name}</p>
                <p className="text-muted">{when(l.created_at)}</p>
              </div>
              <p className="mt-1">
                {l.email && <a className="underline" href={`mailto:${l.email}`}>{l.email}</a>}
                {l.email && l.phone && ' · '}
                {l.phone && <a className="underline" href={`tel:${l.phone.replace(/[^\d+]/g, '')}`}>{l.phone}</a>}
              </p>
              {l.message && <p className="mt-2 whitespace-pre-wrap">{l.message}</p>}
              <p className="mt-2 text-xs text-muted">{mailStatus(l.email_status)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="card grid gap-3">
        <h2 className="h2">Letzte Gespräche</h2>
        {conversations.length === 0 && <p className="text-sm text-muted">Noch keine Gespräche.</p>}
        {conversations.map((c) => {
          const msgs = byConv.get(c.id) ?? []
          const first = msgs.find((m) => m.role === 'user')?.content ?? '…'
          return (
            <details key={c.id} className="rounded-2xl border border-line p-3">
              <summary className="cursor-pointer text-sm">
                <span className="text-muted">{when(c.last_message_at)}</span> · {c.message_count} {c.message_count === 1 ? 'Frage' : 'Fragen'}
                {leadConvs.has(c.id) && <span className="ml-2 rounded-full bg-mint px-2 py-0.5 text-xs font-semibold">Anfrage</span>}
                <span className="block truncate font-medium">{first}</span>
              </summary>
              <div className="mt-3 grid gap-2 text-sm">
                {c.page_url && <p className="break-all text-xs text-muted">Seite: {c.page_url}</p>}
                {msgs.map((m) => (
                  <p key={m.id} className={`whitespace-pre-wrap rounded-xl px-3 py-2 ${m.role === 'user' ? 'ml-8 bg-ink text-paper' : 'mr-8 bg-paper'}`}>
                    {m.content}
                  </p>
                ))}
              </div>
            </details>
          )
        })}
      </section>

      <section className="card grid gap-4">
        <h2 className="h2">Auf der Website einbauen</h2>
        <p className="text-sm text-muted">
          Diese Zeile vor <code>&lt;/body&gt;</code> einfügen, oder in WordPress, Wix, Jimdo oder Squarespace unter «Eigener Code / Custom Code». Wir machen das bei der Einrichtung für dich.
        </p>
        <EmbedCode code={code} />
      </section>

      <section id="einstellungen" className="card grid gap-4">
        <h2 className="h2">Einstellungen und Infos</h2>
        {hinweis && <p className="rounded-xl bg-mint-soft p-3 text-sm">{hinweis}</p>}
        <form action={saveSettings} className="grid gap-4">
          <input type="hidden" name="token" value={token} />
          <SettingsFields s={site} />
          <button className="btn w-fit">Speichern</button>
        </form>
        <div className="grid gap-2 border-t border-line pt-4">
          <h3 className="font-display font-bold">Text von der Website</h3>
          <p className="text-sm text-muted">
            {site.website_url ? <>Rondina kennt auch den Text von {site.website_url}. </> : null}
            {site.website_read_at ? `Zuletzt eingelesen: ${when(site.website_read_at)}.` : 'Noch nicht eingelesen.'} Nach Änderungen an der Website hier neu einlesen.
          </p>
          <form action={importWebsite}>
            <input type="hidden" name="token" value={token} />
            <button className="btn-light" disabled={!site.website_url}>Website neu einlesen</button>
          </form>
          {site.website_text && (
            <details>
              <summary className="cursor-pointer text-sm">Eingelesenen Text ansehen ({site.website_text.length.toLocaleString('de-CH')} Zeichen)</summary>
              <pre className="mt-2 max-h-96 overflow-auto whitespace-pre-wrap rounded-xl bg-paper p-3 text-xs">{site.website_text}</pre>
            </details>
          )}
        </div>
      </section>
      <p className="text-center text-xs text-muted">
        Rondina by jimp.ai · Fragen? <a className="underline" href="mailto:anton@jimp.ai">anton@jimp.ai</a> · Gespräche werden nach 180 Tagen gelöscht.
      </p>
    </main>
  )
}
