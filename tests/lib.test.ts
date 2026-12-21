import { describe, expect, it } from 'vitest'
import { cleanLead, escapeHtml, findEmail, headerSafe, systemPrompt, testAnswer } from '../lib/prompt'
import { allowedUrl, htmlToText, sameSiteLinks } from '../lib/website'

describe('cleanLead', () => {
  it('needs a name and one way to reach the visitor', () => {
    expect(cleanLead({ name: '', email: 'a@b.ch', phone: '', message: '' })).toBe('Name fehlt')
    expect(cleanLead({ name: 'Mia', email: 'nope', phone: '12', message: '' })).toBe('E-Mail-Adresse oder Telefonnummer fehlt')
    expect(cleanLead({ name: ' Mia ', email: 'mia@keller.ch', phone: '', message: 'Reifen' })).toEqual({ name: 'Mia', email: 'mia@keller.ch', phone: '', message: 'Reifen' })
    expect(cleanLead({ name: 'Mia', email: '', phone: '079 123 45 67', message: '' })).toMatchObject({ phone: '079 123 45 67' })
  })
  it('ignores non-strings from the model', () => {
    expect(cleanLead({ name: 42, email: 'mia@keller.ch' })).toBe('Name fehlt')
  })
})

describe('systemPrompt', () => {
  const site = { name: 'Garage Huber', website_url: null, knowledge: 'Offen Mo-Fr', address_form: 'Sie' as const, website_text: 'Reifenwechsel CHF 60' }
  it('contains the infos, the website text and the form of address', () => {
    const p = systemPrompt(site)
    expect(p).toContain('Offen Mo-Fr')
    expect(p).toContain('Reifenwechsel CHF 60')
    expect(p).toContain('«Sie»')
  })
  it('leaves out the website block when there is no website text', () => {
    expect(systemPrompt({ ...site, website_text: '' })).not.toContain('<website>')
  })
})

describe('test mode', () => {
  it('picks the paragraph that matches the question', () => {
    const k = 'Öffnungszeiten: Montag bis Freitag 8-18 Uhr.\n\nPreise: Reifenwechsel kostet CHF 60.'
    expect(testAnswer(k, 'Was kostet ein Reifenwechsel?')).toContain('CHF 60')
  })
  it('finds an email in free text', () => {
    expect(findEmail('Mia Keller, mia@keller.ch bitte')).toBe('mia@keller.ch')
    expect(findEmail('keine')).toBeNull()
  })
})

describe('escaping', () => {
  it('escapes html and header breaks', () => {
    expect(escapeHtml('<b>"x"</b>')).toBe('&lt;b&gt;&quot;x&quot;&lt;/b&gt;')
    expect(headerSafe('a\r\nBcc: x')).toBe('a  Bcc: x')
  })
})

describe('website reader', () => {
  it('turns html into readable text', () => {
    const t = htmlToText('<html><style>.a{}</style><script>x()</script><h1>Garage&nbsp;Huber</h1><p>Offen <b>Mo-Fr</b></p><ul><li>Service</li><li>Reifen</li></ul></html>')
    expect(t).toBe('Garage Huber\nOffen Mo-Fr\n- Service\n- Reifen')
  })
  it('keeps only same-site page links', () => {
    const base = new URL('https://garage-huber.ch/')
    const links = sameSiteLinks('<a href="/preise">x</a><a href="https://other.ch/">y</a><a href="/flyer.pdf">z</a><a href="kontakt?x=1#top">k</a>', base)
    expect(links).toEqual(['https://garage-huber.ch/preise', 'https://garage-huber.ch/kontakt'])
  })
  it('refuses local and IP addresses', () => {
    expect(allowedUrl('garage-huber.ch')?.toString()).toBe('https://garage-huber.ch/')
    expect(allowedUrl('http://localhost:3000')).toBeNull()
    expect(allowedUrl('http://169.254.169.254/')).toBeNull()
    expect(allowedUrl('ftp://x.ch')).toBeNull()
  })
})
