import 'server-only'
import Anthropic from '@anthropic-ai/sdk'
import { db, monthStart, type Site } from './db'
import { env } from './env'
import { sendLeadMail } from './mail'
import {
  cleanLead,
  findEmail,
  HISTORY_MESSAGES,
  leadTool,
  MAX_CONVERSATIONS_PER_IP_PER_DAY,
  MAX_MESSAGES_PER_CONVERSATION,
  systemPrompt,
  testAnswer,
} from './prompt'

// Haiku 5.5: fast and cheap enough for a website chat (about CHF 0.001 per answer).
const MODEL = 'claude-haiku-5-5'

let client: Anthropic | null = null
const claude = () => (client ??= new Anthropic({ apiKey: env.anthropicKey(), maxRetries: 2, timeout: 30_000 }))

export class ChatLimit extends Error {}

type Turn = { role: 'user' | 'assistant'; content: string }

/** Saves a lead, emails it to the business and returns a status line for the model. */
export async function saveLead(site: Site, conversationId: string | null, raw: Record<string, unknown>, pageUrl: string | null) {
  const lead = cleanLead(raw)
  if (typeof lead === 'string') return { ok: false as const, error: lead }
  const transcript: Turn[] = conversationId
    ? (((await db().from('dimmi_messages').select('role, content').eq('conversation_id', conversationId).order('id')).data ?? []) as Turn[])
    : []
  const { data: row, error } = await db()
    .from('dimmi_leads')
    .insert({ site_id: site.id, conversation_id: conversationId, ...lead })
    .select('id')
    .single()
  if (error) return { ok: false as const, error: 'Speichern fehlgeschlagen' }
  const status = await sendLeadMail({
    to: site.contact_email,
    siteName: site.name,
    lead,
    transcript,
    pageUrl,
    customerPageUrl: `${env.baseUrl()}/k/${site.access_token}`,
  })
  await db().from('dimmi_leads').update({ email_status: status }).eq('id', row.id)
  return { ok: true as const }
}

export async function checkQuota(site: Site) {
  const { count } = await db()
    .from('dimmi_messages')
    .select('id', { count: 'exact', head: true })
    .eq('site_id', site.id)
    .eq('role', 'user')
    .gte('created_at', monthStart())
  if ((count ?? 0) >= site.monthly_message_limit) throw new ChatLimit('quota')
}

/** One visitor message in, one answer out. Creates the conversation on the first message. */
export async function handleMessage(opts: {
  site: Site
  conversationId: string | null
  visitorId: string
  ipHash: string
  pageUrl: string | null
  text: string
}): Promise<{ conversationId: string; reply: string; leadSaved: boolean }> {
  const { site } = opts
  await checkQuota(site)

  let conv: { id: string; message_count: number } | null = null
  if (opts.conversationId) {
    const { data } = await db()
      .from('dimmi_conversations')
      .select('id, message_count')
      .eq('id', opts.conversationId)
      .eq('site_id', site.id)
      .eq('visitor_id', opts.visitorId)
      .maybeSingle()
    conv = data
  }
  if (!conv) {
    const { count } = await db()
      .from('dimmi_conversations')
      .select('id', { count: 'exact', head: true })
      .eq('ip_hash', opts.ipHash)
      .gte('created_at', new Date(Date.now() - 86400_000).toISOString())
    if ((count ?? 0) >= MAX_CONVERSATIONS_PER_IP_PER_DAY) throw new ChatLimit('ip')
    const { data, error } = await db()
      .from('dimmi_conversations')
      .insert({ site_id: site.id, visitor_id: opts.visitorId, page_url: opts.pageUrl, ip_hash: opts.ipHash })
      .select('id, message_count')
      .single()
    if (error) throw error
    conv = data
  }
  if (conv.message_count >= MAX_MESSAGES_PER_CONVERSATION) throw new ChatLimit('conversation')

  const { data: past } = await db()
    .from('dimmi_messages')
    .select('role, content')
    .eq('conversation_id', conv.id)
    .order('id', { ascending: false })
    .limit(HISTORY_MESSAGES)
  const history = ((past ?? []) as Turn[]).reverse()
  // The API wants the first message from the user.
  while (history.length && history[0].role !== 'user') history.shift()

  await db().from('dimmi_messages').insert({ conversation_id: conv.id, site_id: site.id, role: 'user', content: opts.text })
  await db()
    .from('dimmi_conversations')
    .update({ message_count: conv.message_count + 1, last_message_at: new Date().toISOString() })
    .eq('id', conv.id)

  let reply: string
  let leadSaved = false
  if (!env.anthropicKey()) {
    const email = findEmail(opts.text)
    if (email) {
      const res = await saveLead(site, conv.id, { name: opts.text.replace(email, '').replace(/[,;:]/g, ' ').trim().split(/\s+/).slice(0, 3).join(' ') || 'Unbekannt', email, phone: '', message: 'Anfrage aus dem Chat (Testmodus)' }, opts.pageUrl)
      leadSaved = res.ok
      reply = res.ok ? '(Testmodus ohne KI) Danke! Ich habe deine Anfrage weitergegeben, das Team meldet sich bei dir.' : `(Testmodus ohne KI) ${res.error}`
    } else reply = testAnswer(`${site.knowledge}\n\n${site.website_text}`, opts.text)
  } else {
    const r = await askClaude(site, conv.id, opts.pageUrl, [...history, { role: 'user', content: opts.text }])
    reply = r.reply
    leadSaved = r.leadSaved
  }

  await db().from('dimmi_messages').insert({ conversation_id: conv.id, site_id: site.id, role: 'assistant', content: reply })
  return { conversationId: conv.id, reply, leadSaved }
}

async function askClaude(site: Site, conversationId: string, pageUrl: string | null, turns: Turn[]) {
  const messages: Anthropic.MessageParam[] = turns.map((t) => ({ role: t.role, content: t.content }))
  let leadSaved = false
  // At most one lead save and one follow-up answer per visitor message.
  for (let round = 0; round < 3; round++) {
    const res = await claude().messages.create({
      model: MODEL,
      max_tokens: 2000,
      output_config: { effort: 'low' },
      system: [{ type: 'text', text: systemPrompt(site), cache_control: { type: 'ephemeral' } }],
      tools: [leadTool],
      messages,
    })
    if (res.stop_reason === 'refusal') return { reply: 'Dazu kann ich leider nichts sagen.', leadSaved }
    const text = res.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('\n').trim()
    const calls = res.content.filter((b): b is Anthropic.ToolUseBlock => b.type === 'tool_use')
    if (res.stop_reason !== 'tool_use' || !calls.length) return { reply: text || 'Entschuldigung, da ist etwas schiefgelaufen. Bitte nochmals versuchen.', leadSaved }

    messages.push({ role: 'assistant', content: res.content })
    const results: Anthropic.ToolResultBlockParam[] = []
    for (const call of calls) {
      if (call.name !== leadTool.name || leadSaved) {
        results.push({ type: 'tool_result', tool_use_id: call.id, content: 'Nicht verfügbar', is_error: true })
        continue
      }
      const saved = await saveLead(site, conversationId, call.input as Record<string, unknown>, pageUrl)
      if (saved.ok) leadSaved = true
      results.push(
        saved.ok
          ? { type: 'tool_result', tool_use_id: call.id, content: 'Gespeichert und an das Team geschickt.' }
          : { type: 'tool_result', tool_use_id: call.id, content: `Nicht gespeichert: ${saved.error}. Frag den Besucher danach.`, is_error: true },
      )
    }
    messages.push({ role: 'user', content: results })
  }
  return { reply: leadSaved ? 'Danke! Die Anfrage ist beim Team, es meldet sich bald.' : 'Entschuldigung, da ist etwas schiefgelaufen.', leadSaved }
}

/** Old chats are deleted after 180 days (see /datenschutz). Called now and then from the chat route. */
export async function cleanup() {
  const cutoff = new Date(Date.now() - 180 * 86400_000).toISOString()
  await db().from('dimmi_conversations').delete().lt('last_message_at', cutoff)
  await db().from('dimmi_leads').delete().lt('created_at', cutoff)
}
