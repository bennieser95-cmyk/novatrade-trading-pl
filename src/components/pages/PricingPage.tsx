import { PageRoute, PricingTier } from '@/types'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { CheckCircle } from '@phosphor-icons/react'

interface PricingPageProps {
  onNavigate: (page: PageRoute) => void
}

export default function PricingPage({ onNavigate }: PricingPageProps) {
  const tiers: PricingTier[] = [
    {
      name: 'Free',
      price: '0€',
      description: 'Perfekt für Einsteiger',
      features: [
        'Unbegrenzte Trades',
        '1€ Ordergebühr pro Trade',
        'Zugang zu allen Märkten',
        'Mobile & Desktop App',
        'Basis-Support',
      ]
    },
    {
      name: 'Plus',
      price: '4,99€',
      description: 'Für aktive Trader',
      features: [
        'Alle Free-Features',
        '0,50€ Ordergebühr pro Trade',
        'Erweiterte Charts',
        'Prioritäts-Support',
        'Steuer-Reports',
        'Sparpläne ab 25€',
      ],
      highlighted: true
    },
    {
      name: 'Pro',
      price: '14,99€',
      description: 'Für Professionals',
      features: [
        'Alle Plus-Features',
        'Keine Ordergebühren',
        'Premium Charts & Tools',
        'Echtzeit-Daten',
        'Persönlicher Account Manager',
        'Sparpläne ab 10€',
        'API-Zugang',
      ]
    },
  ]

  const feeExamples = [
    { type: 'Aktien-Order', free: '1,00€', plus: '0,50€', pro: '0,00€' },
    { type: 'ETF-Order', free: '1,00€', plus: '0,50€', pro: '0,00€' },
    { type: 'Krypto-Spread', free: '1,0%', plus: '0,75%', pro: '0,5%' },
    { type: 'Auszahlung', free: '0,90€', plus: 'Kostenlos', pro: 'Kostenlos' },
    { type: 'Inaktivität', free: 'Keine', plus: 'Keine', pro: 'Keine' },
  ]

  return (
    <div className="w-full py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Preise & Konditionen</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Transparente Preisgestaltung ohne versteckte Kosten. Wählen Sie das Modell, das zu Ihnen passt.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {tiers.map((tier, index) => (
              <Card
                key={index}
                className={`p-8 relative ${
                  tier.highlighted
                    ? 'border-primary shadow-xl scale-105'
                    : 'border-border'
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    Beliebt
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                  <div className="text-4xl font-bold mb-2">{tier.price}</div>
                  <p className="text-sm text-muted-foreground">{tier.description}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" weight="fill" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${tier.highlighted ? 'bg-primary hover:bg-primary/90' : ''}`}
                  variant={tier.highlighted ? 'default' : 'outline'}
                  onClick={() => onNavigate('register')}
                >
                  {tier.name} wählen
                </Button>
              </Card>
            ))}
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6 text-center">Gebührenübersicht</h2>
            <Card className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-4 font-semibold">Gebührenart</th>
                      <th className="text-center p-4 font-semibold">Free</th>
                      <th className="text-center p-4 font-semibold">Plus</th>
                      <th className="text-center p-4 font-semibold">Pro</th>
                    </tr>
                  </thead>
                  <tbody>
                    {feeExamples.map((example, index) => (
                      <tr key={index} className="border-b last:border-b-0">
                        <td className="p-4 font-medium">{example.type}</td>
                        <td className="p-4 text-center text-muted-foreground">{example.free}</td>
                        <td className="p-4 text-center text-muted-foreground">{example.plus}</td>
                        <td className="p-4 text-center text-muted-foreground">{example.pro}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          <div className="p-8 rounded-lg bg-muted/30 border text-center">
            <h3 className="text-2xl font-bold mb-4">Keine versteckten Kosten</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
              Was Sie sehen, ist was Sie zahlen. Keine Depotführungsgebühren, keine Inaktivitätsgebühren, keine Überraschungen.
            </p>
            <Button onClick={() => onNavigate('register')}>
              Jetzt kostenlos starten
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
