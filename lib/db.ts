import 'server-only'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { env } from './env'

let client: SupabaseClient | null = null

// Server-only client with the service role key. Never import this into a client component.
export function db(): SupabaseClient {
  if (!client) client = createClient(env.supabaseUrl(), env.supabaseServiceKey(), { auth: { persistSession: false } })
  return client
}

export type Site = {
  id: string
  name: string
  website_url: string | null
  contact_email: string | null
  knowledge: string
  website_text: string
  website_read_at: string | null
  greeting: string
  address_form: 'du' | 'Sie'
  accent_color: string
  monthly_message_limit: number
  active: boolean
  public_key: string
  access_token: string
  created_at: string
}

export type Conversation = {
  id: string
  site_id: string
  visitor_id: string
  page_url: string | null
  message_count: number
  created_at: string
  last_message_at: string
}

export type Message = { id: number; conversation_id: string; site_id: string; role: 'user' | 'assistant'; content: string; created_at: string }

export type Lead = {
  id: string
  site_id: string
  conversation_id: string | null
  name: string | null
  email: string | null
  phone: string | null
  message: string | null
  email_status: string
  created_at: string
}

export async function siteByToken(token: string): Promise<Site | null> {
  if (!/^[a-f0-9]{48}$/.test(token)) return null
  const { data } = await db().from('dimmi_sites').select('*').eq('access_token', token).maybeSingle()
  return data
}

export async function siteByKey(key: string): Promise<Site | null> {
  if (!isPublicKey(key)) return null
  const { data } = await db().from('dimmi_sites').select('*').eq('public_key', key).maybeSingle()
  return data
}

export function isPublicKey(key: string) {
  return /^[a-z0-9-]{3,40}$/.test(key)
}

/** First day of the current month in Zürich, as an ISO timestamp (close enough for a message quota). */
export function monthStart(now = new Date()): string {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString()
}
