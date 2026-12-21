import { NextResponse } from 'next/server'
import { siteByKey } from '@/lib/db'

// Read by widget.js on the customer's website: only what the bubble needs, nothing private.
export async function GET(_req: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params
  const site = await siteByKey(key)
  const headers = { 'access-control-allow-origin': '*', 'cache-control': 'public, max-age=60' }
  if (!site || !site.active) return NextResponse.json({ active: false }, { status: 404, headers })
  return NextResponse.json(
    { active: true, name: site.name, greeting: site.greeting, color: site.accent_color, du: site.address_form === 'du' },
    { headers },
  )
}
