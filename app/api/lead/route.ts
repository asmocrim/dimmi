import { NextResponse } from 'next/server'
import { z } from 'zod'
import { saveLead } from '@/lib/chat'
import { db, siteByKey } from '@/lib/db'

// The "Kontakt hinterlassen" form inside the chat window, for visitors who prefer a form.
const Body = z.object({
  key: z.string().max(40),
  conversationId: z.uuid().nullable().optional(),
  visitorId: z.string().regex(/^[a-z0-9-]{8,64}$/i),
  pageUrl: z.string().max(500).nullable().optional(),
  name: z.string().max(120),
  email: z.string().max(200),
  phone: z.string().max(40),
  message: z.string().max(2000),
  website: z.string().max(200).optional(), // honeypot: real people leave it empty
})

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: 'Ungültige Anfrage' }, { status: 400 })
  const b = parsed.data
  if (b.website) return NextResponse.json({ ok: true })
  const site = await siteByKey(b.key)
  if (!site || !site.active) return NextResponse.json({ error: 'Dieser Chat ist nicht aktiv.' }, { status: 404 })
  let conversationId: string | null = null
  if (b.conversationId) {
    const { data } = await db()
      .from('dimmi_conversations')
      .select('id')
      .eq('id', b.conversationId)
      .eq('site_id', site.id)
      .eq('visitor_id', b.visitorId)
      .maybeSingle()
    conversationId = data?.id ?? null
  }
  const res = await saveLead(site, conversationId, { ...b, message: b.message || 'Bitte um Kontakt' }, b.pageUrl ?? null)
  if (!res.ok) return NextResponse.json({ error: res.error }, { status: 400 })
  return NextResponse.json({ ok: true })
}
