import { Logo } from '@/app/components/Logo'
import { SettingsFields } from '@/app/components/settings'
import { db, type Site } from '@/lib/db'
import { env } from '@/lib/env'
import { importWebsiteAdmin, isAdmin, login, saveSite } from './actions'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Admin · Rondina', robots: { index: false } }

function SiteForm({ s }: { s?: Site }) {
  return (
    <form action={saveSite} className="grid gap-4">
      <input type="hidden" name="id" value={s?.id ?? ''} />
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor={`name-${s?.id}`}>Name des Geschäfts</label>
          <input className="input" id={`name-${s?.id}`} name="name" defaultValue={s?.name ?? ''} placeholder="Garage Huber" required />
        </div>
        <div>
          <label className="label" htmlFor={`url-${s?.id}`}>Website</label>
          <input className="input" id={`url-${s?.id}`} name="website_url" defaultValue={s?.website_url ?? ''} placeholder="https://garage-huber.ch" />
        </div>
        <div>
          <label className="label" htmlFor={`limit-${s?.id}`}>Nachrichten pro Monat</label>
          <input className="input" id={`limit-${s?.id}`} name="monthly_message_limit" type="number" min={0} defaultValue={s?.monthly_message_limit ?? 2000} />
        </div>
        <label className="flex items-center gap-2 self-end pb-2 text-sm">
          <input type="checkbox" name="active" defaultChecked={s ? s.active : true} /> Aktiv (Chat sichtbar)
        </label>
      </div>
      <SettingsFields s={s} />
      <button className="btn w-fit">{s ? 'Speichern' : 'Kunde anlegen'}</button>
    </form>
  )
}

export default async function Admin({ searchParams }: { searchParams: Promise<{ fehler?: string }> }) {
  const { fehler } = await searchParams
  if (!(await isAdmin()))
    return (
      <main className="mx-auto grid max-w-sm gap-4 p-8">
        <h1 className="flex items-center gap-3 font-display text-2xl font-bold">
          <Logo size={26} /> Admin
        </h1>
        <form action={login} className="grid gap-3">
          <input className="input" type="password" name="key" placeholder="Admin-Schlüssel" />
          <button className="btn">Anmelden</button>
        </form>
      </main>
    )

  const { data, error: listError } = await db().from('dimmi_sites').select('*').order('created_at')
  const problem = fehler || listError?.message
  const sites = (data ?? []) as Site[]
  const base = env.baseUrl()
  return (
    <main className="mx-auto grid max-w-4xl gap-6 p-4 sm:p-8">
      <header>
        <h1 className="flex items-center gap-3 font-display text-3xl font-bold">
          <Logo size={30} /> Admin
        </h1>
        {!env.anthropicKey() && <p className="mt-2 rounded-xl bg-sun/40 p-3 text-sm">Testmodus: kein ANTHROPIC_API_KEY. Der Chat antwortet mit Textstellen statt mit KI.</p>}
        {!env.resendKey() && <p className="mt-2 rounded-xl bg-sun/40 p-3 text-sm">Kein RESEND_API_KEY: Anfragen werden gespeichert, aber nicht per E-Mail verschickt.</p>}
      </header>
      {problem && <p className="rounded-xl border border-danger bg-white p-3 text-sm text-danger">Fehler: {problem}</p>}
      {sites.map((s) => (
        <section key={s.id} className="card grid gap-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="h2">
              {s.name} {!s.active && <span className="text-sm font-normal text-muted">(inaktiv)</span>}
            </h2>
            <span className="font-mono text-sm text-muted">{s.public_key}</span>
          </div>
          <p className="break-all text-sm">
            Kundenseite: <a className="underline" href={`/k/${s.access_token}`}>{`${base}/k/${s.access_token}`}</a>
            <br />
            Chat testen: <a className="underline" href={`/chat/${s.public_key}`}>{`${base}/chat/${s.public_key}`}</a>
          </p>
          <form action={importWebsiteAdmin} className="flex flex-wrap items-center gap-3 text-sm">
            <input type="hidden" name="id" value={s.id} />
            <button className="btn-light" disabled={!s.website_url}>Website einlesen</button>
            <span className="text-muted">
              {s.website_read_at
                ? `Eingelesen ${new Date(s.website_read_at).toLocaleString('de-CH', { timeZone: 'Europe/Zurich' })}, ${s.website_text.length.toLocaleString('de-CH')} Zeichen`
                : 'Noch nicht eingelesen'}
            </span>
          </form>
          <details>
            <summary className="cursor-pointer text-sm font-medium">Bearbeiten</summary>
            <div className="mt-3">
              <SiteForm s={s} />
            </div>
          </details>
        </section>
      ))}
      <section className="card grid gap-3">
        <h2 className="h2">Neuer Kunde</h2>
        <SiteForm />
      </section>
    </main>
  )
}
