import { PageRoute } from '@/types'
import { LinkedinLogo, TwitterLogo, InstagramLogo, FacebookLogo } from '@phosphor-icons/react'

interface FooterProps {
  onNavigate: (page: PageRoute) => void
}

export default function Footer({ onNavigate }: FooterProps) {
  const productLinks = [
    { label: 'Märkte', page: 'markets' as PageRoute },
    { label: 'Preise & Konditionen', page: 'pricing' as PageRoute },
    { label: 'Sicherheit', page: 'security' as PageRoute },
  ]

  const companyLinks = [
    { label: 'Über uns', page: 'about' as PageRoute },
    { label: 'Hilfe & Support', page: 'help' as PageRoute },
  ]

  const legalLinks = [
    { label: 'Impressum', page: 'legal-imprint' as PageRoute },
    { label: 'Datenschutz', page: 'legal-privacy' as PageRoute },
    { label: 'Risikohinweis', page: 'legal-risk' as PageRoute },
  ]

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">N</span>
              </div>
              <span className="font-bold text-lg tracking-tight">NOVATRADE</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Investieren. Einfach. Intelligent.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <TwitterLogo className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <LinkedinLogo className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <InstagramLogo className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <FacebookLogo className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Produkt</h3>
            <ul className="space-y-2">
              {productLinks.map((link) => (
                <li key={link.page}>
                  <button
                    onClick={() => onNavigate(link.page)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Unternehmen</h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.page}>
                  <button
                    onClick={() => onNavigate(link.page)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Rechtliches</h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.page}>
                  <button
                    onClick={() => onNavigate(link.page)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-xs text-muted-foreground text-center md:text-left">
              © 2024 NOVATRADE. Alle Rechte vorbehalten.
            </p>
            <p className="text-xs text-muted-foreground text-center md:text-right max-w-2xl">
              Risikohinweis: Der Handel mit Finanzinstrumenten birgt Risiken. Vergangene Wertentwicklungen sind keine Garantie für zukünftige Erträge.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
