import { useState } from 'react'
import { PageRoute, FAQ } from '@/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Card } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { MagnifyingGlass, ChatCircle, Envelope, MonitorPlay } from '@phosphor-icons/react'

interface HelpPageProps {
  onNavigate: (page: PageRoute) => void
}

export default function HelpPage({ onNavigate }: HelpPageProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const faqs: FAQ[] = [
    { id: '1', category: 'Konto', question: 'Wie eröffne ich ein Konto?', answer: 'Sie können Ihr Konto in wenigen Minuten online eröffnen. Klicken Sie auf "Jetzt starten", geben Sie Ihre Daten ein und verifizieren Sie sich per Video-Ident oder PostIdent.' },
    { id: '2', category: 'Verifizierung', question: 'Welche Dokumente benötige ich für die Verifizierung?', answer: 'Sie benötigen einen gültigen Personalausweis oder Reisepass. Die Verifizierung erfolgt digital per Video-Ident oder klassisch per PostIdent.' },
    { id: '3', category: 'Einzahlung', question: 'Wie tätige ich meine erste Einzahlung?', answer: 'Nach erfolgreicher Kontoeröffnung können Sie per SEPA-Überweisung, Sofortüberweisung oder Kreditkarte einzahlen. Die Gutschrift erfolgt in der Regel innerhalb von 1-2 Werktagen.' },
    { id: '4', category: 'Auszahlung', question: 'Wie lange dauert eine Auszahlung?', answer: 'Auszahlungen werden innerhalb von 1-3 Werktagen auf Ihr hinterlegtes Bankkonto überwiesen. Bei Plus und Pro Accounts sind Auszahlungen kostenfrei.' },
    { id: '5', category: 'Gebühren', question: 'Welche Gebühren fallen an?', answer: 'Die Gebühren variieren je nach gewähltem Tarif. Im Free-Tarif zahlen Sie 1€ pro Order, im Plus-Tarif 0,50€ und im Pro-Tarif entfallen Ordergebühren komplett. Details finden Sie auf unserer Preisseite.' },
    { id: '6', category: 'Steuern', question: 'Wie werden meine Gewinne versteuert?', answer: 'Kapitalerträge unterliegen der Abgeltungssteuer (25% plus Solidaritätszuschlag). NOVATRADE erstellt automatisch Steuerdokumente, die Sie für Ihre Steuererklärung nutzen können.' },
    { id: '7', category: 'Sicherheit', question: 'Wie sicher ist mein Geld?', answer: 'Ihre Gelder werden getrennt vom Betriebsvermögen verwahrt und unterliegen der gesetzlichen Einlagensicherung bis zu 100.000€. Zudem nutzen wir modernste Verschlüsselungstechnologien.' },
    { id: '8', category: 'Trading', question: 'Kann ich auch mobil handeln?', answer: 'Ja, unsere App für iOS und Android bietet die gleichen Funktionen wie die Desktop-Version. Handeln Sie jederzeit und überall.' },
    { id: '9', category: 'Sparpläne', question: 'Wie richte ich einen Sparplan ein?', answer: 'In Ihrem Dashboard wählen Sie das gewünschte Asset aus und klicken auf "Sparplan erstellen". Legen Sie Betrag und Intervall fest – fertig.' },
    { id: '10', category: 'Gebühren', question: 'Gibt es versteckte Kosten?', answer: 'Nein. Wir setzen auf vollständige Transparenz. Alle Kosten sind klar in unserem Preismodell dargestellt. Es gibt keine Depot- oder Inaktivitätsgebühren.' },
    { id: '11', category: 'Account', question: 'Kann ich meinen Account löschen?', answer: 'Ja, Sie können Ihren Account jederzeit in den Einstellungen schließen. Bitte stellen Sie sicher, dass alle Positionen verkauft und Gelder ausgezahlt wurden.' },
    { id: '12', category: 'Limits', question: 'Gibt es Mindest- oder Höchstbeträge?', answer: 'Die Mindesteinzahlung beträgt 1€. Bei Sparplänen liegt das Minimum bei 10€ im Pro-Tarif und 25€ in anderen Tarifen. Es gibt keine Höchstgrenzen.' },
  ]

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="w-full py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">Hilfe & Support</h1>
          <p className="text-lg text-muted-foreground mb-8 text-center">
            Finden Sie Antworten auf häufig gestellte Fragen oder kontaktieren Sie uns direkt
          </p>

          <div className="mb-12">
            <div className="relative">
              <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Durchsuchen Sie unsere Hilfe-Artikel..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <ChatCircle className="w-8 h-8 text-primary mx-auto mb-3" weight="duotone" />
              <h3 className="font-semibold mb-2">Live Chat</h3>
              <p className="text-sm text-muted-foreground mb-3">Mo-Fr 9-18 Uhr</p>
              <Button variant="outline" size="sm">Chat starten</Button>
            </Card>
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <Envelope className="w-8 h-8 text-primary mx-auto mb-3" weight="duotone" />
              <h3 className="font-semibold mb-2">E-Mail Support</h3>
              <p className="text-sm text-muted-foreground mb-3">support@novatrade.de</p>
              <Button variant="outline" size="sm">E-Mail schreiben</Button>
            </Card>
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <MonitorPlay className="w-8 h-8 text-primary mx-auto mb-3" weight="duotone" />
              <h3 className="font-semibold mb-2">Video-Tutorials</h3>
              <p className="text-sm text-muted-foreground mb-3">Schritt für Schritt</p>
              <Button variant="outline" size="sm">Tutorials ansehen</Button>
            </Card>
          </div>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Häufig gestellte Fragen</h2>
            <Accordion type="single" collapsible className="space-y-2">
              {filteredFaqs.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id} className="border rounded-lg px-4">
                  <AccordionTrigger className="hover:no-underline">
                    <div className="text-left">
                      <div className="text-xs text-muted-foreground mb-1">{faq.category}</div>
                      <div className="font-semibold">{faq.question}</div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            {filteredFaqs.length === 0 && (
              <p className="text-center text-muted-foreground py-8">
                Keine Ergebnisse gefunden. Versuchen Sie einen anderen Suchbegriff oder kontaktieren Sie unseren Support.
              </p>
            )}
          </section>

          <section>
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">Kontakt aufnehmen</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Name</label>
                    <Input
                      placeholder="Ihr Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">E-Mail</label>
                    <Input
                      type="email"
                      placeholder="ihre@email.de"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Nachricht</label>
                  <Textarea
                    placeholder="Wie können wir Ihnen helfen?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={5}
                  />
                </div>
                <Button className="w-full">Nachricht senden</Button>
              </div>
            </Card>
          </section>
        </div>
      </div>
    </div>
  )
}
