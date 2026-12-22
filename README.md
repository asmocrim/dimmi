# Rondina by jimp.ai

Website-Chat für Schweizer KMU. Ein Chat-Fenster unten rechts auf der Website des Kunden, eingebaut mit einer Zeile Code. Rondina beantwortet Fragen nur mit den Infos des Geschäfts (eigene Infos + eingelesener Website-Text) und schickt Anfragen (Name + E-Mail oder Telefon) sofort per E-Mail ans Geschäft.

```html
<script src="https://rondina.jimp.ai/widget.js" data-key="PUBLIC_KEY" async></script>
```

Optional: `data-teaser="off"` (no greeting bubble), `data-open="true"` (opens right away). The page can call `window.Rondina.open()`.

## Stack

Next.js 16 on Netlify, Supabase (tables `dimmi_*` in the shared jimp.ai project), Claude API (`claude-haiku-5-5`, effort low), Resend for lead emails.

Hosting: Netlify app `rondina-jimp`, primary domain rondina.jimp.ai; dimmi.jimp.ai stays as an extra address so old embeds keep working.

| Path | What |
| --- | --- |
| `/` | Sales page; its own chat bubble is the live demo (site with key `demo`, answers about Rondina, leads to anton@jimp.ai) |
| `/admin` | Anton: create customers, read their website, get their links (login with `DIMMI_ADMIN_KEY`) |
| `/k/<token>` | Customer page: leads, conversations, embed code, edit infos/greeting/colour, re-read website |
| `/chat/<key>` | The chat window (loaded in an iframe by `widget.js`, or full page for testing) |
| `/widget.js` | The embed script: bubble, greeting teaser, iframe panel (full screen on phones) |
| `POST /api/chat` | One visitor message in, one answer out. Claude can call the `save_lead` tool. |
| `POST /api/lead` | "Kontakt hinterlassen" form in the chat |
| `GET /api/config/<key>` | Public bubble settings for `widget.js` (name, greeting, colour) |
| `/datenschutz` | Privacy notice for chat visitors |

Limits: 1000 characters per message, 40 visitor messages per conversation, 20 new conversations per IP per day, monthly message quota per customer (default 2000). Conversations and leads are deleted after 180 days.

Without `ANTHROPIC_API_KEY` the chat runs in test mode (answers with the best-matching paragraph, saves a lead when the message contains an email). Without `RESEND_API_KEY` leads are stored and shown on the customer page but not emailed.

## Setup

1. **Supabase:** run `supabase/migrations/0001_dimmi.sql` in the SQL editor of the jimp.ai project (the one Pleno uses). It also creates the demo site.
2. **Claude:** create an API key at console.anthropic.com.
3. **Resend:** sign up, add domain `jimp.ai`, put the DNS records it shows in Namecheap (they don't touch the anton@jimp.ai mailbox), create an API key.
4. **Netlify:** new site from this repo, domain `rondina.jimp.ai` (Namecheap: CNAME `dimmi` → the Netlify site). Set the variables from `.env.example`.
5. **Customer:** in `/admin` create the customer with website and lead email, click "Website einlesen", add their FAQ, test on `/chat/<key>`, send them the customer page link and paste the embed code on their site.

## Develop

```bash
npm install
cp .env.example .env.local   # fill in
npm run dev
npm test                     # unit tests: system prompt, lead validation, website reader
```
