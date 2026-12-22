import type { Site } from '@/lib/db'

const COLOR = /^#[0-9a-f]{6}$/i

/** The fields a customer may change themselves (also used by the admin form). */
export function settingsFromForm(form: FormData) {
  const s = (k: string, max: number) => String(form.get(k) ?? '').trim().slice(0, max)
  const color = s('accent_color', 7)
  const email = s('contact_email', 200)
  return {
    greeting: s('greeting', 300) || 'Hoi! Was möchtest du wissen?',
    knowledge: s('knowledge', 30000),
    address_form: form.get('address_form') === 'Sie' ? ('Sie' as const) : ('du' as const),
    accent_color: COLOR.test(color) ? color : '#0F2E2A',
    contact_email: /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email) ? email : null,
  }
}

/** Form fields for greeting, address, colour, lead email and the business's own infos. */
export function SettingsFields({ s }: { s?: Site }) {
  return (
    <>
      <div>
        <label className="label" htmlFor="contact_email">Anfragen per E-Mail an</label>
        <input className="input" id="contact_email" name="contact_email" type="email" defaultValue={s?.contact_email ?? ''} placeholder="info@geschaeft.ch" />
      </div>
      <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <div>
          <label className="label" htmlFor="greeting">Begrüssung im Chat</label>
          <input className="input" id="greeting" name="greeting" defaultValue={s?.greeting ?? 'Hoi! Was möchtest du wissen?'} maxLength={300} />
        </div>
        <div>
          <label className="label" htmlFor="address_form">Anrede</label>
          <select className="input" id="address_form" name="address_form" defaultValue={s?.address_form ?? 'du'}>
            <option value="du">du</option>
            <option value="Sie">Sie</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="accent_color">Farbe</label>
          <input className="h-[46px] w-16 cursor-pointer rounded-xl border border-line bg-white p-1" id="accent_color" name="accent_color" type="color" defaultValue={s?.accent_color ?? '#0F2E2A'} />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="knowledge">Eure Infos für Rondina</label>
        <p className="mb-2 text-sm text-muted">
          Öffnungszeiten, Preise, Leistungen, Anfahrt, häufige Fragen. Was hier steht, gilt vor dem Text von der Website. Was nirgends steht, erfindet Rondina nicht.
        </p>
        <textarea className="input min-h-72 font-mono text-sm" id="knowledge" name="knowledge" defaultValue={s?.knowledge ?? ''} maxLength={30000} />
      </div>
    </>
  )
}
