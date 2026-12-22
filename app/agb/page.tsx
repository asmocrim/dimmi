import type { Metadata } from 'next'
import Link from 'next/link'
import { Logo } from '../components/Logo'

export const metadata: Metadata = { title: 'AGB · Rondina by jimp.ai' }

// Public AGB for Rondina, adapted 21 Dec 2026 from the Pleno AGB (three-part split: order form, AVV, AGB).
// Services and prices live in the order form doc, data duties in the AVV doc.
// Not legal advice: keep in sync with the docs after the lawyer's review.
const H2 = ({ children }: { children: React.ReactNode }) => <h2 className="mt-10 font-display text-xl font-extrabold text-ink">{children}</h2>

export default function AgbPage() {
  return (
    <div className="min-h-screen bg-paper">
      <header className="mx-auto max-w-[760px] px-6 pt-8 sm:px-8">
        <Link href="/" aria-label="Zur Startseite">
          <Logo size={24} />
        </Link>
      </header>
      <main className="mx-auto max-w-[760px] px-6 pb-20 pt-10 leading-relaxed text-ink-2 sm:px-8 [&_a]:underline [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
        <h1 className="font-display text-4xl font-extrabold text-ink">Allgemeine Geschäftsbedingungen (AGB)</h1>
        <p className="text-sm text-muted">Rondina by jimp.ai · Stand: 21. Dezember 2026</p>

        <H2>1. Parteien, Geltung und Vertragsschluss</H2>
        <p>
          <strong>Anbieter:</strong> Anton Malakhovetskiy, Einzelunternehmen, handelnd unter der Marke jimp.ai, Luegislandstrasse 141,
          8051 Zürich, <a href="mailto:anton@jimp.ai">anton@jimp.ai</a>, nachfolgend «jimp.ai».
        </p>
        <p>
          <strong>Kunde:</strong> das Unternehmen, das Rondina bestellt, nachfolgend «Kunde».
        </p>
        <p>
          1.1 Diese AGB regeln die Nutzung des Dienstes <strong>Rondina by jimp.ai</strong> (rondina.jimp.ai), eines Chats mit künstlicher
          Intelligenz (KI) für die Website des Kunden. Sie gelten nur für Unternehmen, nicht für Konsumentinnen und Konsumenten.
        </p>
        <p>
          1.2 Der Vertrag besteht aus: (a) der Bestellung mit Preis und Startdatum (Bestellformular oder Online-Bestellung), (b) dem
          Auftragsbearbeitungsvertrag (AVV), (c) diesen AGB. Bei Widerspruch gilt diese Reihenfolge. In Datenschutzfragen geht der AVV
          immer vor.
        </p>
        <p>
          1.3 Der Vertrag kommt zustande, wenn beide Parteien das Bestellformular unterschreiben (auch elektronisch oder als
          unterschriebenes PDF per E-Mail) oder wenn der Kunde online über den Zahlungslink von jimp.ai bestellt und dabei diese AGB
          akzeptiert. Allgemeine Geschäftsbedingungen des Kunden gelten nicht.
        </p>
        <p>
          1.4 Änderungen dieser AGB teilt jimp.ai mindestens 30 Tage im Voraus per E-Mail mit. Ist der Kunde nicht einverstanden, kann er
          auf das Inkrafttreten hin kündigen. Sonst gelten die neuen AGB als angenommen.
        </p>

        <H2>2. Leistungen</H2>
        <p>2.1 Welche Leistungen enthalten sind und wie viele Nachrichten pro Monat, steht in der Bestellung.</p>
        <p>
          2.2 <strong>KI-Antworten:</strong> Rondina beantwortet Fragen automatisch mit einem KI-Modell, gestützt auf die Infos des Kunden
          und die Texte seiner Website. KI-Antworten können unvollständig oder falsch sein. Der Chat weist die Besucherinnen und
          Besucher darauf hin. jimp.ai garantiert keine bestimmte Qualität einzelner Antworten und keine bestimmte Anzahl Anfragen
          oder Aufträge.
        </p>
        <p>
          2.3 Rondina gibt keine verbindlichen Offerten, Preise oder Zusagen im Namen des Kunden ab. Verbindlich ist nur, was der Kunde
          selbst bestätigt.
        </p>
        <p>
          2.4 jimp.ai darf Rondina weiterentwickeln, Funktionen ändern und das KI-Modell wechseln, solange die vereinbarten Kernleistungen
          erhalten bleiben.
        </p>

        <H2>3. Pflichten des Kunden</H2>
        <p>
          3.1 <strong>Infos und Inhalte:</strong> Der Kunde liefert richtige und aktuelle Infos (z.B. Öffnungszeiten, Preise, Leistungen)
          und hält sie auf seiner Kundenseite aktuell. Für diese Inhalte und für die Texte seiner Website ist er verantwortlich und hat
          die nötigen Rechte. Er prüft die Antworten von Rondina nach dem Start mit einigen Testfragen.
        </p>
        <p>
          3.2 <strong>Datenschutzerklärung:</strong> Der Kunde nennt Rondina by jimp.ai in der Datenschutzerklärung seiner Website
          (Vorlage: <a href="/datenschutz">rondina.jimp.ai/datenschutz</a>).
        </p>
        <p>
          3.3 <strong>Keine sensiblen Themen:</strong> Der Kunde setzt Rondina nicht so ein, dass Besucherinnen und Besucher
          Gesundheitsdaten oder andere besonders schützenswerte Daten eingeben sollen, und nicht für Rechts-, Medizin- oder
          Finanzberatung.
        </p>
        <p>
          3.4 <strong>Zugang:</strong> Der persönliche Link zur Kundenseite ist geheim. Der Kunde gibt ihn nur an eigene Mitarbeitende
          weiter und meldet jimp.ai sofort, wenn er in falsche Hände geraten könnte.
        </p>
        <p>
          3.5 <strong>Kein Missbrauch:</strong> Rondina darf nicht für täuschende oder rechtswidrige Inhalte genutzt werden. Bei einem
          klaren Verstoss darf jimp.ai den Chat sofort pausieren und informiert den Kunden.
        </p>
        <p>
          3.6 Verletzt der Kunde Pflichten aus dieser Ziffer, stellt er jimp.ai von Ansprüchen Dritter und von Bussen frei, die daraus
          entstehen.
        </p>

        <H2>4. Zahlung, Laufzeit und Kündigung</H2>
        <p>4.1 Preise und Zahlungsart stehen in der Bestellung.</p>
        <p>
          4.2 <strong>Kartenzahlung:</strong> Bei Zahlung über Stripe werden Einrichtung und erster Monat beim Abschluss bezahlt, danach
          wird jeden Monat am gleichen Tag im Voraus automatisch abgebucht. Der Kunde erhält jede Rechnung per E-Mail und verwaltet Karte
          und Rechnungen im Kundenportal.
        </p>
        <p>
          4.3 <strong>Zahlungsverzug:</strong> Schlägt eine Kartenzahlung nach den automatischen Wiederholungen fehl oder bleibt eine
          Rechnung nach einer Mahnung mit 10 Tagen Frist unbezahlt, darf jimp.ai den Chat pausieren, bis bezahlt ist. Die Monatsgebühr
          bleibt in dieser Zeit geschuldet.
        </p>
        <p>
          4.4 <strong>Einrichtung:</strong> Die Einrichtungsgebühr wird nicht zurückerstattet, sobald die Einrichtung begonnen hat.
        </p>
        <p>
          4.5 <strong>Laufzeit und Kündigung:</strong> Der Vertrag läuft unbefristet ohne Mindestlaufzeit. Der Kunde kann jederzeit per
          E-Mail oder im Kundenportal auf das Ende der laufenden, bereits bezahlten Monatsperiode kündigen. jimp.ai kann per E-Mail mit
          30 Tagen Frist kündigen. Bereits bezahlte Monate werden nicht zurückerstattet.
        </p>
        <p>
          4.6 <strong>Fristlose Kündigung:</strong> aus wichtigem Grund jederzeit möglich, insbesondere bei schwerem Missbrauch nach 3.5
          oder bei Zahlungsverzug über 60 Tage.
        </p>
        <p>
          4.7 <strong>Preisänderungen:</strong> jimp.ai kann die Preise mit 60 Tagen Ankündigung per E-Mail auf einen Monatsbeginn ändern.
          Der Kunde kann dann auf das Inkrafttreten hin kündigen.
        </p>
        <p>
          4.8 <strong>Nach dem Ende:</strong> Rondina antwortet ab dem letzten Vertragstag nicht mehr; der Kunde entfernt den Code von seiner
          Website. Was mit den Daten geschieht, regelt der AVV.
        </p>

        <H2>5. Verfügbarkeit und Support</H2>
        <p>
          5.1 jimp.ai betreibt Rondina mit der Sorgfalt eines gewissenhaften Anbieters, garantiert aber keine ununterbrochene
          Verfügbarkeit. Rondina hängt von Anthropic (KI-Modell), Supabase, Netlify und Resend ab. Antworten oder E-Mails können sich
          verzögern oder ausfallen.
        </p>
        <p>
          5.2 Zum Schutz vor Missbrauch begrenzt Rondina die Anzahl Nachrichten pro Gespräch und neue Gespräche pro Besucher und Tag.
        </p>
        <p>
          5.3 Support per E-Mail an <a href="mailto:anton@jimp.ai">anton@jimp.ai</a>, Antwort in der Regel innert 1 Arbeitstag.
        </p>

        <H2>6. Haftung</H2>
        <p>6.1 jimp.ai haftet für Schäden, die jimp.ai absichtlich oder grobfahrlässig verursacht, unbeschränkt.</p>
        <p>
          6.2 Für leichte Fahrlässigkeit haftet jimp.ai nur für direkte Schäden und höchstens bis zur Summe, die der Kunde in den 12 Monaten
          vor dem Schadenfall für Rondina bezahlt hat. Für entgangenen Gewinn, verpasste Anfragen, Folgeschäden und Datenverlust bei leichter
          Fahrlässigkeit haftet jimp.ai nicht, soweit gesetzlich zulässig.
        </p>
        <p>
          6.3 jimp.ai haftet nicht für Ausfälle der Unterauftragsbearbeiter, die jimp.ai nicht zu vertreten hat, und nicht für Schäden aus
          Infos oder Inhalten, die der Kunde geliefert hat. Für einzelne falsche KI-Antworten (2.2) haftet jimp.ai nur bei Absicht oder
          grober Fahrlässigkeit.
        </p>

        <H2>7. Datenschutz und Vertraulichkeit</H2>
        <p>
          7.1 jimp.ai bearbeitet die Personendaten der Website-Besucherinnen und -Besucher des Kunden nur als Auftragsbearbeiter nach dem
          AVV. Der AVV ist Teil dieses Vertrags.
        </p>
        <p>
          7.2 Beide Parteien behandeln vertrauliche Informationen der anderen Partei (z.B. Infos, Preise, Zugangsdaten) vertraulich, auch
          nach Vertragsende.
        </p>
        <p>
          7.3 jimp.ai darf den Kunden mit Namen und Logo als Referenz nennen, wenn der Kunde zustimmt (E-Mail genügt). Die Zustimmung kann
          jederzeit widerrufen werden.
        </p>

        <H2>8. Schlussbestimmungen</H2>
        <p>
          8.1 Mitteilungen erfolgen per E-Mail an die Adressen, die bei der Bestellung angegeben wurden. Änderungen dieses Vertrags bedürfen
          der Schriftform; E-Mail genügt.
        </p>
        <p>
          8.2 Ist eine Bestimmung unwirksam, gilt der Rest weiter. An ihre Stelle tritt eine Regel, die dem Zweck möglichst nahe kommt.
        </p>
        <p>
          8.3 jimp.ai darf den Vertrag auf eine Nachfolgegesellschaft (z.B. eine GmbH von Anton Malakhovetskiy) übertragen und informiert den
          Kunden vorher.
        </p>
        <p>8.4 Es gilt Schweizer Recht unter Ausschluss des Wiener Kaufrechts. Gerichtsstand ist Zürich.</p>
      </main>
    </div>
  )
}
