function need(name: string): string {
  const v = process.env[name]
  if (!v) throw new Error(`Missing environment variable ${name}`)
  return v
}

export const env = {
  supabaseUrl: () => need('SUPABASE_URL'),
  supabaseServiceKey: () => need('SUPABASE_SERVICE_ROLE_KEY'),
  // Without a Claude key Rondina runs in test mode: answers are canned, nothing is sent to Anthropic.
  anthropicKey: () => process.env.ANTHROPIC_API_KEY ?? '',
  // Without a Resend key, leads are stored and shown on the customer page, but not emailed.
  resendKey: () => process.env.RESEND_API_KEY ?? '',
  mailFrom: () => process.env.DIMMI_MAIL_FROM ?? 'Rondina <rondina@jimp.ai>',
  baseUrl: () => (process.env.PUBLIC_BASE_URL ?? process.env.URL ?? 'http://localhost:3000').replace(/\/$/, ''),
  adminKey: () => need('DIMMI_ADMIN_KEY'),
}
