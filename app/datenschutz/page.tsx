import type { Metadata } from 'next'
import Link from 'next/link'
import { Logo } from '../components/Logo'

export const metadata: Metadata = { title: 'Datenschutz · Rondina by jimp.ai' }

// Template based on the Swiss Data Protection Act (DSG). Not legal advice:
// check once before the first paying customer, together with the Rondina AVV.
const H2 = ({ children }: { children: React.ReactNode }) => <h2 className="mt-10 font-display text-xl font-extrabold text-ink">{children}</h2>

export default function DatenschutzPage() {
  return (
    <div className="min-h-screen bg-paper">
      <header className="mx-auto max-w-[760px] px-6 pt-8 sm:px-8">
        <Link href="/" aria-label="Zur Startseite">
          <Logo size={24} />
        </Link>
      </header>
      <main className="mx-auto max-w-[760px] px-6 pb-20 pt-10 leading-relaxed text-ink-2 sm:px-8 [&_a]:underline [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
        <h1 className="font-display text-4xl font-extrabold text-ink">Datenschutz bei Rondina</h1>
        <p className="text-sm text-muted">Stand: Dezember 2026</p>
        <p>
          Rondina by jimp.ai ist ein Chat auf den Websites von Geschäften. Hier steht, welche Daten dabei bearbeitet werden, wer
          verantwortlich ist und welche Rechte du hast. Massgebend ist das Schweizer Datenschutzgesetz (DSG).
        </p>

        <H2>1. Du chattest auf der Website eines Geschäfts</H2>
        <p>
          Dann ist das Geschäft, dessen Name oben im Chat steht, für deine Daten <strong>verantwortlich</strong>. jimp.ai betreibt
          Rondina nur als <strong>Auftragsbearbeiter</strong>, nach Weisung des Geschäfts und auf Basis eines Auftragsbearbeitungsvertrags.
        </p>
        <p>Bearbeitet werden:</p>
        <ul>
          <li>Deine Nachrichten und die Antworten von Rondina</li>
          <li>Die Seite, auf der du den Chat geöffnet hast</li>
          <li>Eine zufällige Kennung deines Browsers, damit dein Gespräch beim Neuladen erhalten bleibt (im lokalen Speicher deines Browsers, kein Cookie)</li>
          <li>Ein verschlüsselter Wert (Hash) deiner IP-Adresse, nur um Missbrauch zu begrenzen</li>
          <li>Wenn du eine Anfrage hinterlässt: Name, E-Mail-Adresse oder Telefonnummer und dein Anliegen</li>
        </ul>
        <p>
          Zweck: deine Fragen beantworten und, wenn du das möchtest, deine Anfrage an das Geschäft weitergeben. Anfragen schicken wir
          per E-Mail an das Geschäft. Die Daten werden nicht verkauft und nicht für Werbung genutzt. Bitte gib im Chat keine
          sensiblen Daten an, etwa zur Gesundheit.
        </p>
        <p>
          Die Antworten erzeugt eine KI (Claude von Anthropic). Sie kann Fehler machen. Verbindlich ist, was dir das Geschäft selbst
          bestätigt.
        </p>

        <H2>2. Besuch von rondina.jimp.ai</H2>
        <p>
          Für rondina.jimp.ai ist jimp.ai verantwortlich. Unser Hosting-Anbieter speichert beim Aufruf technische Daten in Server-Logs
          (IP-Adresse, Zeit, aufgerufene Seite, Browser), damit die Seite sicher läuft. Wir setzen keine Tracking- oder Werbe-Cookies.
          Wenn du im Demo-Chat auf dieser Seite eine Anfrage hinterlässt, nutzen wir deine Angaben nur, um dir zu antworten.
        </p>

        <H2>3. Dienstleister und Ausland</H2>
        <ul>
          <li>
            <strong>Anthropic PBC, USA:</strong> erzeugt die Antworten (KI-Modell Claude). Anthropic verwendet die Daten aus der
            Schnittstelle nicht zum Training seiner Modelle. Grundlage: Standardvertragsklauseln.
          </li>
          <li>
            <strong>Supabase Inc.:</strong> Datenbank, gespeichert in der Schweiz (Zürich).
          </li>
          <li>
            <strong>Netlify Inc., USA:</strong> Hosting von Rondina und dieser Website.
          </li>
          <li>
            <strong>Resend Inc., USA:</strong> Versand der E-Mails mit Anfragen an das Geschäft.
          </li>
        </ul>
        <p>
          Wo Daten in die USA gehen, sichern wir sie mit den Garantien nach Art. 16 DSG ab (Data Privacy Framework oder
          Standardvertragsklauseln).
        </p>

        <H2>4. Wie lange</H2>
        <p>
          Gespräche und Anfragen löschen wir nach 180 Tagen, spätestens 30 Tage nach Ende des Vertrags mit dem Geschäft. Die
          E-Mail mit deiner Anfrage liegt danach nur noch beim Geschäft.
        </p>

        <H2>5. Deine Rechte</H2>
        <p>
          Du kannst Auskunft verlangen, falsche Daten berichtigen und Daten löschen lassen. Wende dich am besten direkt an das
          Geschäft. Du kannst aber auch uns schreiben: wir leiten deine Anfrage weiter und helfen bei der Umsetzung. Du kannst dich
          ausserdem an den Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) wenden.
        </p>

        <H2>6. Kontakt</H2>
        <p>
          jimp.ai, Anton Malakhovetskiy, Luegislandstrasse 141, 8051 Zürich, Schweiz
          <br />
          <a href="mailto:anton@jimp.ai">anton@jimp.ai</a>
        </p>
        <p>Wir passen diese Erklärung an, wenn sich Rondina ändert. Es gilt die aktuelle Version auf dieser Seite.</p>
      </main>
    </div>
  )
}
