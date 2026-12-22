import 'server-only'
import { env } from './env'
import { escapeHtml, headerSafe, type LeadInput } from './prompt'

/** Sends a new lead to the business. Returns the status stored on the lead. */
export async function sendLeadMail(opts: {
  to: string | null
  siteName: string
  lead: LeadInput
  transcript: { role: 'user' | 'assistant'; content: string }[]
  pageUrl: string | null
  customerPageUrl: string
}): Promise<string> {
  if (!opts.to) return 'failed: keine E-Mail-Adresse beim Kunden hinterlegt'
  if (!env.resendKey()) return 'dry_run'
  const { lead } = opts
  const lines = [
    `Name: ${lead.name}`,
    ...(lead.email ? [`E-Mail: ${lead.email}`] : []),
    ...(lead.phone ? [`Telefon: ${lead.phone}`] : []),
    ...(opts.pageUrl ? [`Seite: ${opts.pageUrl}`] : []),
    '',
    lead.message,
  ]
  const chat = opts.transcript.map((m) => `${m.role === 'user' ? 'Besucher' : 'Rondina'}: ${m.content}`).join('\n\n')
  const text = `Neue Anfrage über den Website-Chat von ${opts.siteName}\n\n${lines.join('\n')}\n\n--- Gespräch ---\n\n${chat}\n\nAlle Gespräche: ${opts.customerPageUrl}\n\nRondina by jimp.ai`
  const html = `<div style="font-family:Inter,Arial,sans-serif;font-size:15px;line-height:1.5;color:#0F2E2A;max-width:560px">
<p style="font-size:13px;color:#56706A;margin:0 0 8px">Neue Anfrage über den Website-Chat von ${escapeHtml(opts.siteName)}</p>
<h2 style="margin:0 0 12px;font-size:20px">${escapeHtml(lead.name)}</h2>
<p style="margin:0 0 12px">${lead.email ? `E-Mail: <a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a><br>` : ''}${lead.phone ? `Telefon: <a href="tel:${escapeHtml(lead.phone.replace(/[^\d+]/g, ''))}">${escapeHtml(lead.phone)}</a><br>` : ''}${opts.pageUrl ? `Seite: ${escapeHtml(opts.pageUrl)}` : ''}</p>
<p style="margin:0 0 20px;padding:12px 14px;background:#E7FAF1;border-radius:12px">${escapeHtml(lead.message).replace(/\n/g, '<br>')}</p>
<p style="font-size:13px;font-weight:600;margin:0 0 6px">Gespräch</p>
${opts.transcript.map((m) => `<p style="margin:0 0 8px;font-size:14px"><b>${m.role === 'user' ? 'Besucher' : 'Rondina'}:</b> ${escapeHtml(m.content).replace(/\n/g, '<br>')}</p>`).join('')}
<p style="margin:20px 0 0;font-size:13px"><a href="${escapeHtml(opts.customerPageUrl)}">Alle Gespräche ansehen</a> · Rondina by jimp.ai</p>
</div>`
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${env.resendKey()}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: env.mailFrom(),
        to: [opts.to],
        reply_to: lead.email || undefined,
        subject: `Neue Anfrage: ${headerSafe(lead.name)}${lead.message ? ` – ${headerSafe(lead.message).slice(0, 60)}` : ''}`,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10000),
    })
    if (res.ok) return 'sent'
    return `failed: ${res.status} ${(await res.text()).slice(0, 200)}`
  } catch (e) {
    return `failed: ${e instanceof Error ? e.message : 'unbekannt'}`
  }
}
