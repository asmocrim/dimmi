// Reads a business website into plain text, so Rondina has something to answer from on day one.

const MAX_PAGES = 8
const MAX_CHARS = 40000

export function htmlToText(html: string): string {
  return html
    .replace(/<(script|style|noscript|svg|iframe|template)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(br|\/p|\/div|\/h[1-6]|\/tr|\/section|\/article|\/header|\/footer)\b[^>]*>/gi, '\n')
    .replace(/<li\b[^>]*>/gi, '\n- ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/[ \t]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/\n+(?=- )/g, '\n')
    .trim()
}

export function sameSiteLinks(html: string, base: URL): string[] {
  const out = new Set<string>()
  for (const m of html.matchAll(/href\s*=\s*["']([^"']+)["']/gi)) {
    try {
      const u = new URL(m[1], base)
      if (u.host !== base.host || !/^https?:$/.test(u.protocol)) continue
      if (/\.(pdf|jpe?g|png|gif|webp|svg|zip|docx?|xlsx?|mp4|mp3|ics)$/i.test(u.pathname)) continue
      u.hash = ''
      u.search = ''
      out.add(u.toString())
    } catch {}
  }
  return [...out]
}

/** Only public http(s) hosts; no IP literals or local names. */
export function allowedUrl(raw: string): URL | null {
  try {
    const u = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`)
    if (!/^https?:$/.test(u.protocol)) return null
    const h = u.hostname
    if (!h.includes('.') || /^[\d.]+$/.test(h) || h.includes(':') || /(^|\.)(localhost|local|internal)$/i.test(h)) return null
    return u
  } catch {
    return null
  }
}

async function get(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      headers: { 'user-agent': 'RondinaBot/1.0 (+https://rondina.jimp.ai)' },
      redirect: 'follow',
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok || !(res.headers.get('content-type') ?? '').includes('text/html')) return null
    return (await res.text()).slice(0, 2_000_000)
  } catch {
    return null
  }
}

/** Home page plus up to 7 linked pages of the same site, as text with a heading per page. */
export async function readWebsite(raw: string): Promise<{ text: string; pages: number } | string> {
  const start = allowedUrl(raw)
  if (!start) return 'Ungültige Adresse'
  const home = await get(start.toString())
  if (!home) return 'Die Website konnte nicht geladen werden'
  const urls = [start.toString(), ...sameSiteLinks(home, start).filter((u) => u.replace(/\/$/, '') !== start.toString().replace(/\/$/, ''))]
  const htmls = [home, ...(await Promise.all(urls.slice(1, MAX_PAGES).map(get)))]
  const parts: string[] = []
  const seen = new Set<string>()
  htmls.forEach((html, i) => {
    if (!html) return
    const text = htmlToText(html)
    if (text.length < 80 || seen.has(text)) return
    seen.add(text)
    parts.push(`### Seite ${urls[i]}\n${text}`)
  })
  return { text: parts.join('\n\n').slice(0, MAX_CHARS), pages: parts.length }
}
