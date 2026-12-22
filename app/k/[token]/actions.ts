'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { db, siteByToken } from '@/lib/db'
import { readWebsite } from '@/lib/website'
import { settingsFromForm } from '@/app/components/settings'

function back(token: string, note: string) {
  revalidatePath(`/k/${token}`)
  redirect(`/k/${token}?hinweis=${encodeURIComponent(note)}#einstellungen`)
}

export async function saveSettings(form: FormData) {
  const token = String(form.get('token') ?? '')
  const site = await siteByToken(token)
  if (!site) throw new Error('Unbekannter Link')
  const { error } = await db().from('dimmi_sites').update(settingsFromForm(form)).eq('id', site.id)
  back(token, error ? `Fehler: ${error.message}` : 'Gespeichert. Rondina nutzt die neuen Infos ab sofort.')
}

export async function importWebsite(form: FormData) {
  const token = String(form.get('token') ?? '')
  const site = await siteByToken(token)
  if (!site) throw new Error('Unbekannter Link')
  if (!site.website_url) return back(token, 'Keine Website hinterlegt. Schreib uns, dann tragen wir sie ein.')
  const res = await readWebsite(site.website_url)
  if (typeof res === 'string') return back(token, `Fehler: ${res}`)
  await db().from('dimmi_sites').update({ website_text: res.text, website_read_at: new Date().toISOString() }).eq('id', site.id)
  back(token, `Website eingelesen: ${res.pages} Seiten.`)
}
