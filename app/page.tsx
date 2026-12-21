import Script from 'next/script'
import Link from 'next/link'
import { Logo, Mark } from './components/Logo'
import { OpenChat } from './components/OpenChat'

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

const pains = [
  ['Das Telefon klingelt mitten in der Arbeit', '«Habt ihr am Samstag offen?» Zum fünften Mal heute. Dimmi beantwortet das, bevor jemand anruft.'],
  ['E-Mails mit Fragen, die längst auf der Website stehen', 'Niemand liest fünf Unterseiten. Aber fast alle stellen gern eine kurze Frage.'],
  ['Besucher gehen, ohne sich zu melden', 'Abends um zehn will niemand ein Formular ausfüllen. Ein Chat, der sofort antwortet, schon.'],
]

const features = [
  {
    title: 'Antwortet nur mit deinen Infos',
    text: 'Dimmi kennt deine Website und alles, was du uns gibst: Zeiten, Preise, Ablauf, Anfahrt. Was Dimmi nicht weiss, erfindet er nicht, sondern gibt die Frage an dich weiter.',
    icon: <path d="M12 3 4 6v6c0 4.4 3.4 8.3 8 9 4.6-.7 8-4.6 8-9V6z M9 12l2 2 4-4" />,
  },
  {
    title: 'Anfragen direkt in dein Postfach',
    text: 'Will jemand eine Offerte, einen Termin oder einen Rückruf, fragt Dimmi nach Name und Kontakt und schickt dir alles per E-Mail, mit dem ganzen Gespräch.',
    icon: <path d="M3 6h18v12H3z M3 7l9 6 9-6" />,
  },
  {
    title: 'Spricht die Sprache deiner Kunden',
    text: 'Deutsch, Französisch, Italienisch, Englisch, Portugiesisch, Albanisch und viele mehr. Dimmi antwortet in der Sprache, in der gefragt wird.',
    icon: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M3 12h18 M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />,
  },
  {
    title: 'Du siehst jedes Gespräch',
    text: 'Auf deiner eigenen Dimmi-Seite liest du alle Fragen nach und passt die Infos selbst an. So merkst du auch, was auf deiner Website fehlt.',
    icon: <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />,
  },
]

const steps = [
  ['Wir lesen deine Website ein', 'Und ergänzen in einem 20-Minuten-Gespräch, was Kunden sonst noch fragen.'],
  ['Wir bauen Dimmi ein', 'Eine Zeile Code. Klappt mit WordPress, Wix, Jimdo, Squarespace, Webflow und jeder anderen Website.'],
  ['Dimmi antwortet', 'Rund um die Uhr. Anfragen landen in deinem Postfach, du rufst zurück.'],
]

const trades = ['Handwerk', 'Garagen', 'Praxen', 'Treuhand', 'Immobilien', 'Gastro', 'Fitness', 'Schulen', 'Coiffeure', 'Hotels']

const included = [
  'Chat auf deiner Website, in deiner Farbe',
  'Antworten mit deinen Infos, in jeder Sprache',
  'Anfragen sofort per E-Mail',
  'Eigene Seite mit allen Gesprächen',
  'Bis 2000 Nachrichten pro Monat',
  'Einrichtung, Test und Einbau durch uns',
  'Anpassungen der Infos jederzeit inklusive',
  'Daten in der Schweiz, nach Schweizer DSG',
]

const faqs = [
  ['Erfindet Dimmi Antworten?', 'Dimmi ist angewiesen, nur mit deinen Infos zu antworten. Fehlt etwas, sagt Dimmi das und bietet an, die Frage an dich weiterzugeben. Ganz ausschliessen kann man Fehler bei KI nie, darum siehst du jedes Gespräch und kannst die Infos jederzeit ergänzen.'],
  ['Brauche ich eine neue Website?', 'Nein. Dimmi kommt mit einer Zeile Code auf deine bestehende Website. Den Einbau machen wir für dich.'],
  ['Was passiert mit den Daten?', 'Gespeichert wird in der Schweiz (Zürich). Die KI dahinter ist Claude von Anthropic; Gespräche werden nicht zum Training verwendet. Du bekommst von uns einen Auftragsbearbeitungsvertrag nach DSG. Nach 180 Tagen löschen wir alte Gespräche.'],
  ['Kann ich jederzeit kündigen?', 'Ja, monatlich. Keine Mindestlaufzeit.'],
  ['Was, wenn mehr als 2000 Nachrichten kommen?', 'Dann melden wir uns bei dir. Bei den meisten KMU-Websites reicht das locker.'],
]

function Phone() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      {/* A sample SME website with Dimmi open on it. */}
      <div className="overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_30px_80px_-30px_rgba(15,46,42,.45)]">
        <div className="flex items-center gap-1.5 border-b border-line bg-paper px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E3E0D6]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E3E0D6]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E3E0D6]" />
          <span className="ml-3 flex-1 rounded-full bg-white px-3 py-1 text-xs text-muted">garage-huber.ch</span>
        </div>
        <div className="relative h-[440px] bg-[linear-gradient(180deg,#EEF1F4_0%,#fff_60%)] p-6">
          <p className="font-display text-lg font-extrabold text-[#1F3A5F]">Garage Huber</p>
          <div className="mt-6 h-3 w-40 rounded bg-[#1F3A5F]/15" />
          <div className="mt-2 h-3 w-56 rounded bg-[#1F3A5F]/10" />
          <div className="mt-2 h-3 w-48 rounded bg-[#1F3A5F]/10" />
          <div className="absolute bottom-4 right-4 w-[300px] overflow-hidden rounded-2xl bg-white shadow-[0_12px_40px_rgba(0,0,0,.18)]">
            <div className="flex items-center gap-2 bg-[#1F3A5F] px-3 py-2.5 text-white">
              <Mark size={20} color="#fff" dots="#1F3A5F" back="rgba(255,255,255,.55)" edge="#1F3A5F" />
              <p className="text-sm font-bold">Garage Huber</p>
            </div>
            <div className="grid gap-2 bg-[#F7F7F4] p-3 text-[13px] leading-snug">
              <p className="max-w-[85%] justify-self-end rounded-[14px_14px_4px_14px] bg-[#1F3A5F] px-3 py-2 text-white">Macht ihr auch Reifenwechsel am Samstag?</p>
              <p className="max-w-[88%] rounded-[14px_14px_14px_4px] bg-white px-3 py-2 shadow-sm">
                Ja, im Oktober und November jeden Samstag 8 bis 12 Uhr. Wechsel CHF 60, mit Einlagerung CHF 100. Soll ich dir einen Termin anfragen?
              </p>
              <p className="max-w-[85%] justify-self-end rounded-[14px_14px_4px_14px] bg-[#1F3A5F] px-3 py-2 text-white">Ja gern, Mia Keller, 079 123 45 67</p>
              <p className="max-w-[88%] rounded-[14px_14px_14px_4px] bg-white px-3 py-2 shadow-sm">Danke Mia! Ich habe es weitergegeben, die Garage ruft dich heute noch an.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -left-4 bottom-16 hidden rotate-[-3deg] rounded-2xl bg-white p-3 text-sm shadow-[0_12px_30px_rgba(0,0,0,.14)] sm:block">
        <p className="text-xs text-muted">Neue Anfrage per E-Mail</p>
        <p className="font-semibold">Mia Keller · Reifenwechsel</p>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <div className="overflow-x-clip">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 sm:px-8">
        <Logo size={26} />
        <nav className="flex items-center gap-6 text-sm font-medium">
          <a href="#so-gehts" className="hidden hover:underline sm:inline">So geht&apos;s</a>
          <a href="#preis" className="hidden hover:underline sm:inline">Preis</a>
          <a href="#fragen" className="hidden hover:underline sm:inline">Fragen</a>
          <OpenChat className="btn">Live ausprobieren</OpenChat>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 pb-20 pt-8 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pt-14">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-mint-soft px-3 py-1 text-sm font-semibold text-mint-dark">
              <span className="h-2 w-2 rounded-full bg-mint" /> Website-Chat für Schweizer KMU
            </p>
            <h1 className="mt-5 font-display text-[44px] font-extrabold leading-[1.02] sm:text-6xl">
              Deine Website beantwortet Fragen. <span className="text-mint-dark">Auch um 22 Uhr.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
              Dimmi kennt deine Öffnungszeiten, Preise und Leistungen, antwortet Besuchern sofort und schickt dir jede Anfrage per E-Mail. Eingebaut mit einer Zeile Code.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <OpenChat className="btn-mint">
                <Mark size={22} color="#0F2E2A" dots="#3DDC97" edge="#3DDC97" /> Frag Dimmi jetzt
              </OpenChat>
              <a href="#preis" className="btn-ghost">Preis ansehen</a>
            </div>
            <p className="mt-4 text-sm text-muted">Der Chat unten rechts ist echt. Frag ihn, was du über Dimmi wissen willst.</p>
          </div>
          <Phone />
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <h2 className="max-w-2xl font-display text-3xl font-extrabold sm:text-4xl">Die gleichen Fragen, jeden Tag. Du hast Besseres zu tun.</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {pains.map(([t, x]) => (
                <div key={t} className="rounded-3xl bg-paper p-6">
                  <p className="font-display text-lg font-bold">{t}</p>
                  <p className="mt-2 leading-relaxed text-ink-2">{x}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20 sm:px-8">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Was Dimmi macht</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {features.map((f) => (
              <div key={f.title} className="card">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mint text-ink">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {f.icon}
                  </svg>
                </span>
                <h3 className="mt-4 font-display text-xl font-bold">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-2">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="so-gehts" className="bg-ink py-20 text-paper">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">In drei Tagen live. Du machst fast nichts.</h2>
            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              {steps.map(([t, x], i) => (
                <li key={t} className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
                  <span className="font-display text-4xl font-extrabold text-mint">{i + 1}</span>
                  <p className="mt-3 font-display text-lg font-bold">{t}</p>
                  <p className="mt-2 leading-relaxed text-paper/75">{x}</p>
                </li>
              ))}
            </ol>
            <div className="mt-12">
              <p className="text-sm font-semibold uppercase tracking-wider text-paper/60">Passt für alle, die oft das Gleiche gefragt werden</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {trades.map((t) => (
                  <li key={t} className="rounded-full bg-white/10 px-4 py-2 text-sm">{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="preis" className="mx-auto max-w-6xl px-6 py-20 sm:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Ein Preis. Alles drin.</h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-2">
                Weniger als eine Stunde Telefon pro Monat. Und Dimmi nimmt auch dann ab, wenn du nicht kannst.
              </p>
            </div>
            <div className="card p-8">
              <p className="font-display text-5xl font-extrabold">
                CHF 79<span className="text-xl font-bold text-muted"> / Monat</span>
              </p>
              <p className="mt-2 text-ink-2">+ CHF 290 einmalig für Einrichtung und Einbau. Monatlich kündbar.</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {included.map((x) => (
                  <li key={x} className="flex gap-2 text-[15px]">
                    <span className="mt-0.5 text-mint-dark"><Check /></span>
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <OpenChat className="btn-mint">Im Chat anfragen</OpenChat>
                <a className="btn-ghost" href="mailto:anton@jimp.ai?subject=Dimmi">anton@jimp.ai</a>
              </div>
            </div>
          </div>
        </section>

        <section id="fragen" className="bg-white py-20">
          <div className="mx-auto max-w-3xl px-6 sm:px-8">
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Fragen</h2>
            <div className="mt-8 divide-y divide-line">
              {faqs.map(([q, a]) => (
                <details key={q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
                    {q}
                    <span className="text-2xl leading-none text-muted transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-ink-2">{a}</p>
                </details>
              ))}
            </div>
            <p className="mt-8 text-ink-2">
              Noch eine Frage? <OpenChat className="font-semibold underline">Frag Dimmi.</OpenChat>
            </p>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-10 text-sm text-muted sm:px-8">
        <span className="flex items-center gap-3">
          <Logo size={20} /> <span>by <a className="hover:underline" href="https://www.jimp.ai">jimp.ai</a>, Zürich</span>
        </span>
        <span className="flex gap-5">
          <Link className="hover:underline" href="/agb">AGB</Link>
          <Link className="hover:underline" href="/datenschutz">Datenschutz</Link>
          <a className="hover:underline" href="https://www.jimp.ai/impressum">Impressum</a>
          <a className="hover:underline" href="mailto:anton@jimp.ai">anton@jimp.ai</a>
        </span>
      </footer>
      <Script src="/widget.js" data-key="demo" strategy="afterInteractive" />
    </div>
  )
}
