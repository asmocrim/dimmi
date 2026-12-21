import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { siteByKey } from '@/lib/db'
import { ChatWindow } from './ChatWindow'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Chat', robots: { index: false } }

// The chat window. Shown inside the customer's website (iframe from widget.js) or full page.
export default async function ChatPage({
  params,
  searchParams,
}: {
  params: Promise<{ key: string }>
  searchParams: Promise<{ embed?: string; page?: string }>
}) {
  const { key } = await params
  const { embed, page } = await searchParams
  const site = await siteByKey(key)
  if (!site || !site.active) notFound()
  return (
    <ChatWindow
      siteKey={site.public_key}
      name={site.name}
      greeting={site.greeting}
      color={site.accent_color}
      du={site.address_form === 'du'}
      embed={embed === '1'}
      pageUrl={page ?? null}
    />
  )
}
