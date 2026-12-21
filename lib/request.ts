import 'server-only'
import { createHash } from 'node:crypto'
import { env } from './env'

/** Salted hash of the visitor's IP; never stored in clear. */
export function ipHash(req: Request) {
  const ip = (req.headers.get('x-nf-client-connection-ip') ?? req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim()
  return createHash('sha256').update(`${env.supabaseServiceKey().slice(-16)}:${ip}`).digest('hex').slice(0, 32)
}
