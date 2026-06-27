import { PageRoute } from '@/types'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ShieldCheck, Lock, Fingerprint, Bank, ShieldChevron, Eye } from '@phosphor-icons/react'

interface SecurityPageProps {
  onNavigate: (page: PageRoute) => void
}

export default function SecurityPage({ onNavigate }: SecurityPageProps) {
  const securityFeatures = [
    {
      icon: Lock,
      title: 'End-to-End Verschlüsselung',
      description: 'Alle Daten werden mit modernsten Verschlüsselungsstandards (AES-256) geschützt. Ihre Informationen sind bei uns sicher.'
    },
    {
      icon: Fingerprint,
      title: 'Zwei-Faktor-Authentifizierung',
      description: 'Schützen Sie Ihr Konto mit 2FA. Unterstützt werden Authenticator-Apps, SMS und biometrische Verfahren.'
    },
    {
      icon: Fingerprint,
      title: 'Biometrischer Login',
      description: 'Nutzen Sie Face ID oder Fingerabdruck für schnellen und sicheren Zugang zu Ihrem Konto.'
    },
    {
      icon: Bank,
      title: 'Einlagensicherung',
      description: 'Ihre Gelder werden getrennt verwahrt und unterliegen den gesetzlichen Einlagensicherungssystemen bis zu 100.000€.'
    },
    {
      icon: ShieldChevron,
      title: 'Betrugserkennung',
      description: 'KI-gestützte Systeme überwachen Transaktionen rund um die Uhr auf verdächtige Aktivitäten.'
    },
    {
      icon: Eye,
      title: 'Datenschutz',
      description: 'Wir geben Ihre Daten niemals an Dritte weiter. Volle DSGVO-Konformität und transparente Datenschutzrichtlinien.'
    },
  ]

  const protectionSteps = [
    {
      title: 'Ihre Daten',
      description: 'Sichere Übertragung via SSL/TLS',
      icon: '1'
    },
    {
      title: 'Verschlüsselung',
      description: 'AES-256 Bit Verschlüsselung',
      icon: '2'
    },
    {
      title: 'Verifizierung',
      description: 'Multi-Faktor-Authentifizierung',
      icon: '3'
    },
    {
      title: 'Überwachung',
      description: '24/7 Sicherheitsmonitoring',
      icon: '4'
    },
  ]

  return (
    <div className="w-full py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <section className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
              <ShieldCheck className="w-8 h-8 text-primary" weight="duotone" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Sicherheit auf Bankniveau</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ihre Sicherheit steht bei uns an erster Stelle. Wir nutzen modernste Technologien, um Ihre Daten und Ihr Vermögen zu schützen.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {securityFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" weight="duotone" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              )
            })}
          </div>

          <section className="mb-16 p-8 rounded-lg bg-gradient-to-br from-muted/50 to-muted/30 border">
            <h2 className="text-3xl font-bold mb-8 text-center">Wie wir Sie schützen</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {protectionSteps.map((step, index) => (
                <div key={index} className="text-center relative">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold mb-4">
                    {step.icon}
                  </div>
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                  {index < protectionSteps.length - 1 && (
                    <div className="hidden md:block absolute top-6 left-[calc(50%+1.5rem)] w-[calc(100%-3rem)] h-0.5 bg-border" />
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <Card className="p-8">
              <h2 className="text-3xl font-bold mb-6">Compliance & Regulierung</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  NOVATRADE arbeitet mit regulierten Partnern zusammen und erfüllt alle gesetzlichen Anforderungen für Finanzdienstleistungen.
                </p>
                <p>
                  Unsere Prozesse werden regelmäßig von unabhängigen Prüfern auditiert. Wir setzen auf volle Transparenz und informieren Sie jederzeit über den Status Ihrer Investitionen.
                </p>
                <p className="text-sm">
                  Alle Kundengelder werden gemäß den regulatorischen Vorgaben getrennt vom Betriebsvermögen verwahrt.
                </p>
              </div>
            </Card>
          </section>

          <div className="text-center p-8 rounded-lg bg-muted/30 border">
            <h3 className="text-2xl font-bold mb-4">Haben Sie Fragen zur Sicherheit?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Unser Support-Team steht Ihnen jederzeit zur Verfügung. Weitere Informationen finden Sie auch in unserem Help Center.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={() => onNavigate('help')}>
                Zum Help Center
              </Button>
              <Button variant="outline" onClick={() => onNavigate('about')}>
                Mehr über uns
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
