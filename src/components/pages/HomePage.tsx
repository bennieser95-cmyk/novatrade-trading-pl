import { useEffect, useState } from 'react'
import { PageRoute, MarketTickerItem } from '@/types'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  TrendUp, 
  Clock, 
  ShieldCheck, 
  CurrencyCircleDollar,
  ArrowRight,
  Quotes,
  CheckCircle
} from '@phosphor-icons/react'

interface HomePageProps {
  onNavigate: (page: PageRoute) => void
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [tickerItems, setTickerItems] = useState<MarketTickerItem[]>([
    { ticker: 'BTC', name: 'Bitcoin', price: 67234.56, change: 3.45 },
    { ticker: 'ETH', name: 'Ethereum', price: 3842.21, change: 2.12 },
    { ticker: 'DAX', name: 'DAX 40', price: 18543.87, change: -0.34 },
    { ticker: 'S&P 500', name: 'S&P 500', price: 5234.12, change: 0.89 },
    { ticker: 'GOLD', name: 'Gold', price: 2387.45, change: 1.23 },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setTickerItems(prev => prev.map(item => ({
        ...item,
        price: item.price + (Math.random() - 0.5) * 10,
        change: item.change + (Math.random() - 0.5) * 0.1
      })))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const features = [
    {
      icon: CurrencyCircleDollar,
      title: 'Fractional Investing',
      description: 'Investieren Sie bereits ab 1€ in Ihre Wunsch-Assets. Bruchteile von Aktien und ETFs machen es möglich.'
    },
    {
      icon: Clock,
      title: 'Automatisierte Sparpläne',
      description: 'Richten Sie wiederkehrende Investitionen ein und bauen Sie langfristig Vermögen auf – vollautomatisch.'
    },
    {
      icon: TrendUp,
      title: 'Niedrige Gebühren',
      description: 'Transparente Kostenstruktur ohne versteckte Gebühren. Mehr von Ihrem Geld fließt in Ihre Investments.'
    },
    {
      icon: ShieldCheck,
      title: 'Schnelle Ausführung',
      description: 'Blitzschnelle Order-Ausführung in Echtzeit. Nutzen Sie Marktchancen, sobald sie sich bieten.'
    },
  ]

  const steps = [
    {
      number: '01',
      title: 'Konto eröffnen',
      description: 'Registrieren Sie sich in wenigen Minuten – vollständig digital und papierlos.'
    },
    {
      number: '02',
      title: 'Verifizieren',
      description: 'Legitimieren Sie sich sicher über Video-Ident oder PostIdent.'
    },
    {
      number: '03',
      title: 'Investieren',
      description: 'Starten Sie sofort mit dem Trading und bauen Sie Ihr Portfolio auf.'
    },
  ]

  const testimonials = [
    {
      name: 'Sarah M.',
      role: 'Investorin seit 2023',
      quote: 'Endlich eine Plattform, die Investieren wirklich einfach macht. Die niedrigen Gebühren und die intuitive App haben mich überzeugt.'
    },
    {
      name: 'Thomas K.',
      role: 'Investor seit 2022',
      quote: 'Als Anfänger war ich anfangs skeptisch, aber NOVATRADE hat mir geholfen, Vertrauen in meine Investitionsentscheidungen zu gewinnen.'
    },
    {
      name: 'Lisa R.',
      role: 'Investorin seit 2024',
      quote: 'Die automatisierten Sparpläne sind perfekt für meinen Vermögensaufbau. Einmal eingerichtet und es läuft.'
    },
  ]

  const partners = ['TechCrunch', 'Handelsblatt', 'Forbes', 'Finanztest', 'WirtschaftsWoche']

  return (
    <div className="w-full">
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-accent py-24 md:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 tracking-tight">
              Die neue Art zu investieren – einfach, sicher, transparent.
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Bauen Sie Ihr Vermögen auf mit Zugang zu Aktien, ETFs, Krypto und mehr. Für Einsteiger und Profis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-background text-foreground hover:bg-background/90 text-base"
                onClick={() => onNavigate('register')}
              >
                Jetzt starten
                <ArrowRight className="ml-2" weight="bold" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 text-base"
                onClick={() => onNavigate('markets')}
              >
                Märkte erkunden
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-6 bg-muted/30 border-y border-border overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex gap-8 animate-marquee">
            {[...tickerItems, ...tickerItems].map((item, index) => (
              <div key={`${item.ticker}-${index}`} className="flex items-center gap-3 min-w-fit">
                <div className="text-sm">
                  <span className="font-semibold">{item.ticker}</span>
                  <span className="text-muted-foreground ml-2">{item.name}</span>
                </div>
                <div className="text-sm font-medium">
                  €{item.price.toFixed(2)}
                </div>
                <Badge variant={item.change >= 0 ? 'default' : 'destructive'} className="text-xs">
                  {item.change >= 0 ? '+' : ''}{item.change.toFixed(2)}%
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Warum NOVATRADE?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Modernste Technologie trifft auf intuitive Bedienung. Investieren war noch nie so zugänglich.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card 
                  key={index} 
                  className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-border"
                >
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
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">So funktioniert's</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              In nur drei einfachen Schritten zu Ihrem ersten Investment
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground font-bold text-2xl mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-0.5 bg-border" />
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button size="lg" onClick={() => onNavigate('register')}>
              Jetzt kostenlos starten
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Was unsere Kunden sagen</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tausende Investoren vertrauen bereits auf NOVATRADE
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 border-border">
                <Quotes className="w-8 h-8 text-primary/20 mb-4" weight="fill" />
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <span className="text-primary-foreground font-semibold text-sm">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <p className="text-sm text-muted-foreground mb-4">Bekannt aus</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
              {partners.map((partner, index) => (
                <div key={index} className="text-muted-foreground/60 font-semibold text-lg">
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-br from-primary via-primary/90 to-accent">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
              Bereit, Ihre Finanzreise zu starten?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8">
              Eröffnen Sie jetzt Ihr kostenloses Konto und erhalten Sie Zugang zu den globalen Märkten.
            </p>
            <Button 
              size="lg" 
              className="bg-background text-foreground hover:bg-background/90"
              onClick={() => onNavigate('register')}
            >
              Konto eröffnen – kostenlos
              <ArrowRight className="ml-2" weight="bold" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
