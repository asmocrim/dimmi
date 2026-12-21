'use server'

import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { timingSafeEqual } from 'node:crypto'
import { db } from '@/lib/db'
import { env } from '@/lib/env'
import { readWebsite } from '@/lib/website'
import { settingsFromForm } from '@/app/components/settings'

const COOKIE = 'dimmi_admin'

function same(a: string, b: string) {
  const x = Buffer.from(a)
  const y = Buffer.from(b)
  return x.length === y.length && timingSafeEqual(x, y)
}

export async function isAdmin(): Promise<boolean> {
  const v = (await cookies()).get(COOKIE)?.value ?? ''
  return !!v && same(v, env.adminKey())
}

export async function login(form: FormData) {
  const key = String(form.get('key') ?? '')
  if (same(key, env.adminKey()))
    (await cookies()).set(COOKIE, key, { httpOnly: true, secure: true, sameSite: 'strict', maxAge: 60 * 60 * 24 * 30, path: '/admin' })
  revalidatePath('/admin')
}

function back(error?: string) {
  revalidatePath('/admin')
  redirect(error ? `/admin?fehler=${encodeURIComponent(error)}` : '/admin')
}

export async function saveSite(form: FormData) {
  if (!(await isAdmin())) throw new Error('Nicht angemeldet')
  const id = String(form.get('id') ?? '')
  const row = {
    ...settingsFromForm(form),
    name: String(form.get('name') ?? '').trim(),
    website_url: String(form.get('website_url') ?? '').trim() || null,
    monthly_message_limit: Number(form.get('monthly_message_limit') || 2000),
    active: form.get('active') === 'on',
  }
  if (!row.name) return back('Name fehlt')
  const { error } = id ? await db().from('dimmi_sites').update(row).eq('id', id) : await db().from('dimmi_sites').insert(row)
  back(error?.message)
}

export async function importWebsiteAdmin(form: FormData) {
  if (!(await isAdmin())) throw new Error('Nicht angemeldet')
  const id = String(form.get('id') ?? '')
  const { data: site } = await db().from('dimmi_sites').select('website_url').eq('id', id).maybeSingle()
  if (!site?.website_url) return back('Zuerst eine Website-Adresse speichern')
  const res = await readWebsite(site.website_url)
  if (typeof res === 'string') return back(res)
  const { error } = await db().from('dimmi_sites').update({ website_text: res.text, website_read_at: new Date().toISOString() }).eq('id', id)
  back(error?.message)
}
