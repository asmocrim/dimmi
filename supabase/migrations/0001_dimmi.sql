-- Rondina by jimp.ai, v1 schema.
-- Lives in the shared jimp.ai Supabase project, so every table has the dimmi_ prefix.
-- All access goes through the server with the service role key. RLS is on with no
-- policies, so the public anon key can read nothing.

create extension if not exists pgcrypto;

create table dimmi_sites (
  id uuid primary key default gen_random_uuid(),
  name text not null,                         -- business name, e.g. "Garage Huber"
  website_url text,
  contact_email text,                         -- leads go here
  knowledge text not null default '',         -- the business's own infos and FAQ (wins over website_text)
  website_text text not null default '',      -- read from the website by "Website einlesen"
  website_read_at timestamptz,
  greeting text not null default 'Hoi! Was möchtest du wissen?',
  address_form text not null default 'du' check (address_form in ('du', 'Sie')),
  accent_color text not null default '#0F2E2A',
  monthly_message_limit int not null default 2000,
  active boolean not null default true,
  public_key text not null unique default encode(gen_random_bytes(10), 'hex'),  -- in the embed code
  access_token text not null unique default encode(gen_random_bytes(24), 'hex'), -- customer page
  created_at timestamptz not null default now()
);

create table dimmi_conversations (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references dimmi_sites(id) on delete cascade,
  visitor_id text not null,                   -- random id from the visitor's browser
  page_url text,
  ip_hash text,                               -- salted hash, only to limit abuse (new chats per day)
  message_count int not null default 0,       -- visitor messages
  created_at timestamptz not null default now(),
  last_message_at timestamptz not null default now()
);
create index on dimmi_conversations (site_id, last_message_at desc);
create index on dimmi_conversations (ip_hash, created_at);

create table dimmi_messages (
  id bigint generated always as identity primary key,
  conversation_id uuid not null references dimmi_conversations(id) on delete cascade,
  site_id uuid not null references dimmi_sites(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz not null default now()
);
create index on dimmi_messages (conversation_id, id);
create index on dimmi_messages (site_id, created_at);

create table dimmi_leads (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references dimmi_sites(id) on delete cascade,
  conversation_id uuid references dimmi_conversations(id) on delete set null,
  name text,
  email text,
  phone text,
  message text,
  email_status text not null default 'pending', -- pending | sent | dry_run | failed: <reason>
  created_at timestamptz not null default now()
);
create index on dimmi_leads (site_id, created_at desc);

alter table dimmi_sites enable row level security;
alter table dimmi_conversations enable row level security;
alter table dimmi_messages enable row level security;
alter table dimmi_leads enable row level security;

-- Newer Supabase projects no longer grant the API roles access to new tables automatically.
grant usage on schema public to service_role;
grant select, insert, update, delete on dimmi_sites, dimmi_conversations, dimmi_messages, dimmi_leads to service_role;
grant usage, select on all sequences in schema public to service_role;

-- The sales page demo: Rondina answers questions about Rondina. Leads go to Anton.
insert into dimmi_sites (name, website_url, contact_email, public_key, greeting, knowledge, monthly_message_limit)
values (
  'Rondina by jimp.ai',
  'https://rondina.jimp.ai',
  'anton@jimp.ai',
  'demo',
  'Hoi! Ich bin Rondina. Frag mich, was ich auf deiner Website machen würde.',
  $$Rondina by jimp.ai ist ein Website-Chat für Schweizer KMU.

Was Rondina macht:
- Ein Chat-Fenster unten rechts auf der Website des Geschäfts. Eingebaut mit einer einzigen Zeile Code, funktioniert mit WordPress, Wix, Squarespace, Jimdo, Webflow und jeder anderen Website.
- Rondina beantwortet Fragen von Besuchern rund um die Uhr, nur mit den Infos des Geschäfts: Öffnungszeiten, Preise, Leistungen, Anfahrt, Ablauf, häufige Fragen. Was Rondina nicht weiss, erfindet Rondina nicht, sondern bietet an, die Frage weiterzugeben.
- Wenn jemand eine Offerte, einen Termin oder einen Rückruf möchte, fragt Rondina nach Name und E-Mail oder Telefonnummer und schickt die Anfrage sofort per E-Mail an das Geschäft.
- Rondina antwortet in der Sprache des Besuchers: Deutsch, Französisch, Italienisch, Englisch und viele mehr.
- Das Geschäft sieht auf seiner eigenen Rondina-Seite alle Gespräche und Anfragen und kann die Infos jederzeit selbst anpassen.

Einrichtung:
- Wir (jimp.ai) lesen die Website des Geschäfts ein, ergänzen die Infos in einem kurzen Gespräch (ca. 20 Minuten), testen Rondina und bauen sie ein. Dauer: meist 2 bis 3 Arbeitstage.
- Farbe und Begrüssung passen wir an das Geschäft an.

Preis:
- Einrichtung einmalig CHF 290.
- Danach CHF 79 pro Monat. Darin enthalten: bis 2000 Nachrichten pro Monat, Anpassungen der Infos durch uns, Support per E-Mail.
- Monatlich kündbar, keine Mindestlaufzeit.

Für wen:
- KMU, die oft die gleichen Fragen per Telefon oder E-Mail bekommen: Handwerk, Garagen, Praxen, Treuhand, Immobilien, Gastro, Fitness, Schulen, Coiffeure und viele mehr.

Datenschutz:
- Daten in der Schweiz gespeichert (Zürich). Die KI ist Claude von Anthropic. Gespräche werden nicht zum Training verwendet. Nach Schweizer Datenschutzgesetz (DSG), mit Auftragsbearbeitungsvertrag.
- Keine Cookies für Werbung oder Tracking.

Über jimp.ai:
- jimp.ai ist ein Zürcher Studio für KI-Software für KMU, von Anton Malakhovetskiy und Jeremy Kuwegu. Weitere Produkte: Pleno (SMS, die den Terminkalender füllen) und Rechtklar.
- Kontakt: anton@jimp.ai, Website https://www.jimp.ai

Demo:
- Dieses Gespräch ist die Demo: genau so würde Rondina auf der Website eines Geschäfts antworten, nur mit dessen Infos.
- Wer Rondina für das eigene Geschäft möchte, kann hier im Chat Name und E-Mail hinterlassen. Anton meldet sich innert eines Arbeitstages.$$,
  5000
);
