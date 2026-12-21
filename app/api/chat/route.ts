import { NextResponse } from 'next/server'
import { z } from 'zod'
import { ChatLimit, cleanup, handleMessage } from '@/lib/chat'
import { siteByKey } from '@/lib/db'
import { MAX_MESSAGE_CHARS } from '@/lib/prompt'
import { ipHash } from '@/lib/request'

const Body = z.object({
  key: z.string().max(40),
  conversationId: z.uuid().nullable().optional(),
  visitorId: z.string().regex(/^[a-z0-9-]{8,64}$/i),
  pageUrl: z.string().max(500).nullable().optional(),
  message: z.string().trim().min(1).max(MAX_MESSAGE_CHARS),
})

const LIMIT_TEXT: Record<string, string> = {
  quota: 'Der Chat ist im Moment nicht erreichbar. Bitte kontaktiere das Team direkt.',
  conversation: 'Dieses Gespräch ist sehr lang geworden. Bitte lade die Seite neu oder kontaktiere das Team direkt.',
  ip: 'Zu viele Gespräche von diesem Anschluss. Bitte versuche es morgen wieder.',
}

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: 'Ungültige Anfrage' }, { status: 400 })
  const b = parsed.data
  const site = await siteByKey(b.key)
  if (!site || !site.active) return NextResponse.json({ error: 'Dieser Chat ist nicht aktiv.' }, { status: 404 })
  try {
    const out = await handleMessage({
      site,
      conversationId: b.conversationId ?? null,
      visitorId: b.visitorId,
      ipHash: ipHash(req),
      pageUrl: b.pageUrl ?? null,
      text: b.message,
    })
    if (Math.random() < 0.01) cleanup().catch(() => {})
    return NextResponse.json(out)
  } catch (e) {
    if (e instanceof ChatLimit) return NextResponse.json({ error: LIMIT_TEXT[e.message] }, { status: 429 })
    console.error('dimmi chat', e)
    return NextResponse.json({ error: 'Da ist etwas schiefgelaufen. Bitte versuche es nochmals.' }, { status: 500 })
  }
}
