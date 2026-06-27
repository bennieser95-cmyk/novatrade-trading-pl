import { PageRoute } from '@/types'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Target, Lightbulb, Users, Calendar } from '@phosphor-icons/react'

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  const team = [
    { name: 'Dr. Anna Schmidt', role: 'CEO & Gründerin', initial: 'A' },
    { name: 'Michael Weber', role: 'CTO', initial: 'M' },
    { name: 'Sarah Klein', role: 'Head of Product', initial: 'S' },
    { name: 'Thomas Müller', role: 'Head of Compliance', initial: 'T' },
  ]

  const milestones = [
    { year: '2021', title: 'Gründung', description: 'NOVATRADE wird in Berlin gegründet' },
    { year: '2022', title: '10.000 Nutzer', description: 'Erreichen des ersten großen Meilensteins' },
    { year: '2023', title: 'Series A', description: 'Erfolgreiche Finanzierungsrunde' },
    { year: '2024', title: '100.000+ Nutzer', description: 'Führender Neobroker in Deutschland' },
  ]

  return (
    <div className="w-full py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">Über uns</h1>
          <p className="text-lg text-muted-foreground mb-12 text-center max-w-2xl mx-auto">
            Wir demokratisieren Investieren und machen es für alle zugänglich – einfach, transparent und fair.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <Card className="p-6">
              <Target className="w-8 h-8 text-primary mb-4" weight="duotone" />
              <h3 className="text-xl font-semibold mb-2">Mission</h3>
              <p className="text-muted-foreground text-sm">
                Jedem Menschen die Möglichkeit geben, sein Vermögen aufzubauen und finanzielle Freiheit zu erreichen.
              </p>
            </Card>
            <Card className="p-6">
              <Lightbulb className="w-8 h-8 text-primary mb-4" weight="duotone" />
              <h3 className="text-xl font-semibold mb-2">Vision</h3>
              <p className="text-muted-foreground text-sm">
                Die führende Plattform für modernes Investieren in Europa werden – durch Innovation und Kundenzentrierung.
              </p>
            </Card>
            <Card className="p-6">
              <Users className="w-8 h-8 text-primary mb-4" weight="duotone" />
              <h3 className="text-xl font-semibold mb-2">Werte</h3>
              <p className="text-muted-foreground text-sm">
                Transparenz, Vertrauen, Innovation und Kundenorientierung sind die Grundpfeiler unseres Handelns.
              </p>
            </Card>
          </div>

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Unser Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member, index) => (
                <Card key={index} className="p-6 text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-foreground font-bold text-2xl">{member.initial}</span>
                  </div>
                  <h3 className="font-semibold mb-1">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </Card>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Unsere Geschichte</h2>
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                      <Calendar weight="duotone" />
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">{milestone.year}</div>
                    <h3 className="text-xl font-semibold mb-1">{milestone.title}</h3>
                    <p className="text-muted-foreground">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="p-8 rounded-lg bg-muted/30 border text-center">
            <h3 className="text-2xl font-bold mb-4">Werde Teil unseres Teams</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Wir suchen talentierte Menschen, die mit uns die Zukunft des Investierens gestalten wollen.
            </p>
            <Button>Karriere bei NOVATRADE</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
