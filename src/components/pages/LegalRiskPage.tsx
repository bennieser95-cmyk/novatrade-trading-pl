import { PageRoute } from '@/types'
import { Card } from '@/components/ui/card'
import { Warning } from '@phosphor-icons/react'

interface LegalRiskPageProps {
  onNavigate: (page: PageRoute) => void
}

export default function LegalRiskPage({ onNavigate }: LegalRiskPageProps) {
  return (
    <div className="w-full py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <Card className="p-8 mb-8 bg-destructive/10 border-destructive">
            <div className="flex items-start gap-4">
              <Warning className="w-8 h-8 text-destructive flex-shrink-0 mt-1" weight="fill" />
              <div>
                <h2 className="text-2xl font-bold mb-2 text-destructive">Wichtiger Risikohinweis</h2>
                <p className="text-sm">
                  Der Handel mit Finanzinstrumenten birgt erhebliche Risiken. Bitte lesen Sie die folgenden Hinweise sorgfältig durch.
                </p>
              </div>
            </div>
          </Card>

          <div className="prose prose-slate max-w-none">
            <h1 className="text-4xl font-bold mb-8">Risikohinweis</h1>
            
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Allgemeine Risiken</h2>
              <p>
                Der Handel mit Wertpapieren, Derivaten, Kryptowährungen und anderen Finanzinstrumenten ist mit erheblichen Risiken verbunden und kann zum vollständigen Verlust des eingesetzten Kapitals führen.
              </p>
              <p className="mt-4">
                Die Wertentwicklung in der Vergangenheit ist kein verlässlicher Indikator für die zukünftige Wertentwicklung. Kurse können sowohl steigen als auch fallen.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Marktrisiko</h2>
              <p>
                Finanzinstrumente unterliegen Marktschwankungen, die durch zahlreiche Faktoren beeinflusst werden:
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-2">
                <li>Wirtschaftliche Entwicklungen</li>
                <li>Politische Ereignisse</li>
                <li>Unternehmensberichte und -nachrichten</li>
                <li>Änderungen in der Gesetzgebung</li>
                <li>Währungsschwankungen</li>
                <li>Zinsentwicklungen</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Hebelprodukte und Derivate</h2>
              <p>
                Der Handel mit Hebelprodukten und Derivaten ist besonders risikoreich. Der Einsatz von Hebeln kann zu überproportionalen Gewinnen, aber auch zu überproportionalen Verlusten führen.
              </p>
              <p className="mt-4">
                In extremen Fällen können Verluste das eingesetzte Kapital übersteigen (Nachschusspflicht). Solche Produkte sind nur für erfahrene Anleger geeignet.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Kryptowährungen</h2>
              <p>
                Kryptowährungen unterliegen besonders hohen Kursschwankungen und regulatorischen Unsicherheiten:
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-2">
                <li>Extreme Volatilität</li>
                <li>Begrenzter Anlegerschutz</li>
                <li>Technologische Risiken</li>
                <li>Regulatorische Unsicherheit</li>
                <li>Liquiditätsrisiken</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Liquiditätsrisiko</h2>
              <p>
                Nicht alle Finanzinstrumente können jederzeit zu einem fairen Preis verkauft werden. In Zeiten geringer Marktliquidität oder bei weniger gehandelten Werten kann es schwierig sein, Positionen zu gewünschten Preisen zu schließen.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Emittentenrisiko</h2>
              <p>
                Bei Anleihen, Zertifikaten und strukturierten Produkten besteht das Risiko, dass der Emittent zahlungsunfähig wird. In diesem Fall kann es zum Totalverlust kommen.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Steuerliche Aspekte</h2>
              <p>
                Die steuerliche Behandlung von Kapitalerträgen hängt von Ihren individuellen Verhältnissen ab und kann sich ändern. Wir empfehlen, sich steuerlich beraten zu lassen.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Keine Anlageberatung</h2>
              <p>
                NOVATRADE bietet keine Anlageberatung an. Alle Informationen auf unserer Plattform dienen ausschließlich Informationszwecken und stellen keine Aufforderung zum Kauf oder Verkauf dar.
              </p>
              <p className="mt-4">
                Investitionsentscheidungen sollten Sie nur auf Grundlage Ihrer persönlichen Ziele, finanziellen Situation und Risikobereitschaft treffen.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Empfehlung</h2>
              <p>
                Investieren Sie nur Geld, dessen Verlust Sie sich leisten können. Diversifizieren Sie Ihre Anlagen und informieren Sie sich umfassend, bevor Sie Investitionsentscheidungen treffen.
              </p>
            </section>

            <p className="text-sm text-muted-foreground mt-8 p-4 bg-muted rounded-lg">
              <strong>Hinweis:</strong> Dieser Risikohinweis ist nicht abschließend. Weitere Informationen zu spezifischen Risiken finden Sie in den jeweiligen Produktinformationen und Verkaufsprospekten.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
