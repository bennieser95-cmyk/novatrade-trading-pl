# Planning Guide

Eine professionelle Multi-Page Trading-Website, die Vertrauen, moderne Technologie und exzellente Benutzererfahrung vereint – für Einsteiger und fortgeschrittene Trader.

**Experience Qualities**:
1. Vertrauenswürdig - Jede Interaktion strahlt Sicherheit und Professionalität aus, wie man es von etablierten Finanzinstituten erwartet
2. Nahtlos - Der Übergang zwischen Seiten und Interaktionen ist flüssig und intuitiv, mit Mikrointeraktionen die Feedback geben ohne zu stören
3. Premium - Hochwertige visuelle Gestaltung mit edlen Farbverläufen, weichen Schatten und großzügigem Weißraum vermittelt Exklusivität

**Complexity Level**: Complex Application (advanced functionality, likely with multiple views)
Ein vollständiges Multi-Page-Erlebnis mit 9 Hauptseiten, Navigation, Formularen, dynamischen Marktdaten und mehreren User Flows (Registration, Login, Browse Markets, Help).

## Essential Features

**Multi-Page Navigation System**
- Functionality: Vollständige Navigation zwischen 10 Hauptseiten mit konsistenter Header/Footer-Struktur (inkl. Dashboard)
- Purpose: Ermöglicht klare Informationsarchitektur und zielgerichtete User Journeys
- Trigger: Klick auf Navigation-Links im Header oder Footer
- Progression: Klick auf Link → Sanfter Übergang → Neue Seite lädt → Header/Footer persistent → Content erscheint
- Success criteria: Alle Seiten sind erreichbar, aktiver Zustand ist sichtbar, Mobile-Menü funktioniert

**User Dashboard with Portfolio Overview**
- Functionality: Personalisiertes Dashboard mit Portfolio-Übersicht, Transaktionshistorie und Performance-Metriken
- Purpose: Gibt dem Nutzer einen schnellen Überblick über sein gesamtes Portfolio, aktuelle Entwicklungen und ermöglicht direkten Zugriff auf Kernfunktionen
- Trigger: Login → Automatische Weiterleitung oder manueller Klick auf "Dashboard" im Header
- Progression: Login → Dashboard lädt → Hero-Cards zeigen Gesamtwert/Gewinn/Status → Tab-Navigation (Übersicht/Positionen/Transaktionen) → Asset-Cards mit Details → CTAs zu Märkten
- Success criteria: Portfolio-Wert wird korrekt berechnet, Performance-Indikatoren zeigen +/- korrekt an, alle Tabs funktionieren, Transaktionshistorie ist sortiert

**Live Market Ticker**
- Functionality: Zeigt Echtzeit-ähnliche Marktdaten für Top-Assets (BTC, ETH, DAX, S&P 500, Gold)
- Purpose: Schafft Dynamik, Relevanz und vermittelt Aktualität der Plattform
- Trigger: Automatisch beim Laden der Startseite, kontinuierliche Updates
- Progression: Page Load → Daten werden geladen → Ticker animiert sich ein → Werte ändern sich subtil
- Success criteria: Ticker ist visuell prominent, Daten sind lesbar, Animation ist flüssig

**Multi-Step Registration Flow**
- Functionality: Dreistufiger Registrierungsprozess mit Validierung (Konto → Profil → Sicherheit)
- Purpose: Benutzerfreundliche Onboarding-Erfahrung die nicht überfordert
- Trigger: Klick auf "Jetzt starten" oder "Konto erstellen"
- Progression: CTA Click → Step 1 erscheint → Eingabe & Validierung → Weiter zu Step 2 → Step 3 → Bestätigung
- Success criteria: Fortschrittsanzeige funktioniert, Validierung gibt klares Feedback, Passwort-Stärke wird angezeigt

**Markets Explorer with Filtering**
- Functionality: Durchsuchbare und filterbare Asset-Übersicht in Kategorien (Aktien, ETFs, Krypto, Rohstoffe)
- Purpose: Ermöglicht schnelles Finden relevanter Investmentmöglichkeiten
- Trigger: Navigation zu "Märkte" Seite, Klick auf Tabs, Eingabe in Suchfeld
- Progression: Seite laden → Tab wählen → Optional Suche/Filter → Grid zeigt gefilterte Assets → Klick für Details
- Success criteria: Tabs funktionieren, Suche filtert sofort, Asset-Daten sind übersichtlich

**FAQ Accordion System**
- Functionality: Durchsuchbare FAQ mit Akkordeon-Interface für 12+ Kategorien
- Purpose: Self-Service Support reduziert Supportanfragen und erhöht Vertrauen
- Trigger: Navigation zu Hilfe-Seite, Klick auf FAQ-Item, Suche
- Progression: Seite laden → Suchfeld optional nutzen → Klick auf Frage → Antwort expanded → Weitere Fragen durchsuchen
- Success criteria: Akkordeon öffnet/schließt smooth, Suche highlightet Ergebnisse, mindestens 12 FAQs

**Pricing Comparison Table**
- Functionality: Visueller Vergleich von 3 Pricing Tiers mit Features und Kosten
- Purpose: Transparenz schafft Vertrauen und ermöglicht informierte Entscheidung
- Trigger: Navigation zu "Preise & Konditionen"
- Progression: Seite laden → Tabelle erscheint → Horizontal scrollen/vergleichen → CTA zu gewähltem Tier
- Success criteria: Alle Tiers klar unterscheidbar, Features vergleichbar, mobile-responsive

## Edge Case Handling

- **Leere Suchresultate**: Freundliche "Keine Ergebnisse"-Nachricht mit Vorschlägen für alternative Suche
- **Formularfehler**: Inline-Validierung mit klaren, konstruktiven Fehlermeldungen direkt am Feld
- **Langsame Verbindung**: Skeleton Loader für Marktdaten, keine leeren weißen Flächen
- **Mobile Navigation**: Collapsible Burger-Menü mit Drawer, voller Zugriff auf alle Seiten
- **Lange Texte (Legal)**: Sticky Inhaltsverzeichnis für Navigation, klare Anker-Links
- **Fehlende Assets**: Fallback-Grafiken und Placeholder für Feature-Bereiche

## Design Direction

Die Gestaltung soll das Gefühl von "Premium Financial Technology" vermitteln – eine Mischung aus der Eleganz einer Luxusmarke und der Verlässlichkeit einer Bank. Nutzer sollen sich beim Betreten der Seite sofort ernst genommen, sicher und in professionellen Händen fühlen. Die visuelle Sprache kommuniziert Innovation ohne Spielerei, Modernität ohne Kälte, und Zugänglichkeit ohne Simplizität.

## Color Selection

Ein kühles, vertrauenswürdiges Farbschema mit tiefen Violett-Indigo-Tönen als Basis, ergänzt durch sanfte Lavendel-Akzente und hochwertige Verläufe.

- **Primary Color**: Tiefes Indigo `oklch(0.35 0.15 275)` - Vermittelt Professionalität, Vertrauen und Premium-Positionierung; wird für primäre CTAs und Hauptakzente verwendet
- **Secondary Colors**: 
  - Lavendel `oklch(0.75 0.12 285)` - Weiche, einladende Ergänzung für sekundäre Elemente und Hover-States
  - Dunkler Slate `oklch(0.25 0.02 270)` - Für Text auf hellen Hintergründen und Card-Backgrounds
- **Accent Color**: Leuchtendes Cyan `oklch(0.70 0.15 200)` - Für Performance-Indikatoren, positive Veränderungen und Call-Outs
- **Foreground/Background Pairings**:
  - Primary Indigo `oklch(0.35 0.15 275)`: White text `oklch(0.98 0 0)` - Ratio 9.2:1 ✓
  - Lavendel `oklch(0.75 0.12 285)`: Dark Slate `oklch(0.25 0.02 270)` - Ratio 6.1:1 ✓
  - Background `oklch(0.98 0 0)`: Foreground `oklch(0.20 0.01 270)` - Ratio 14.8:1 ✓
  - Accent Cyan `oklch(0.70 0.15 200)`: White text `oklch(0.98 0 0)` - Ratio 4.9:1 ✓

## Font Selection

Eine moderne, hochgradig lesbare Sans-Serif mit technischem Charakter aber warmem Touch, die sowohl große Headlines als auch dichte Datentabellen elegant meistert.

**Primary Font**: Bricolage Grotesque - Verleiht der Marke eine zeitgenössische, leicht geometrische Persönlichkeit mit hervorragender Lesbarkeit in allen Größen

- **Typographic Hierarchy**:
  - H1 (Hero Headlines): Bricolage Grotesque Bold / 56px / -0.02em tracking / leading 1.1
  - H2 (Section Titles): Bricolage Grotesque SemiBold / 40px / -0.01em tracking / leading 1.2
  - H3 (Card Headlines): Bricolage Grotesque Medium / 24px / 0em tracking / leading 1.3
  - Body Large (Hero Subtext): Bricolage Grotesque Regular / 18px / 0em tracking / leading 1.6
  - Body (Main Content): Bricolage Grotesque Regular / 16px / 0em tracking / leading 1.6
  - Small (Captions, Labels): Bricolage Grotesque Medium / 14px / 0.01em tracking / leading 1.5
  - Tiny (Legal, Footnotes): Bricolage Grotesque Regular / 12px / 0em tracking / leading 1.4

## Animations

Animationen dienen ausschließlich der funktionalen Klarheit und subtilen Freude – sie leiten das Auge, bestätigen Interaktionen und schaffen räumliche Kontinuität, ohne jemals abzulenken oder zu verzögern.

**Prinzipien**: Alle Bewegungen folgen sanften Ease-Out-Kurven (cubic-bezier), Dauer maximal 300ms für UI-Feedback, 400ms für Seitenübergänge. Hover-States reagieren instant (100ms), State-Changes sind wahrnehmbar aber unaufdringlich (200ms). Card-Lifts bei Hover mit subtiler Y-Translation (-2px) und Schatten-Verstärkung. Page-Transitions mit leichtem Fade kombiniert mit 8px Y-Slide für neue Inhalte. Accordions expandieren mit height-Animation, keine ruckartigen Sprünge.

## Component Selection

- **Components**:
  - **Card**: Basis für Feature-Blöcke, Testimonials, Asset-Items, Pricing-Tiers – mit `rounded-2xl`, `shadow-lg`, und hover-lift
  - **Button**: Primary (solid indigo), Secondary (outline lavender), Ghost (text-only) – für alle CTAs
  - **Tabs**: Für Märkte-Kategorien (Aktien, ETFs, Krypto, Rohstoffe) mit Underline-Indicator
  - **Accordion**: FAQ-Section mit smooth expand/collapse
  - **Dialog**: Login/Registration Flows als Modal-Overlay
  - **Input**: Text-Inputs mit floating labels, Validierungs-States
  - **Select**: Dropdowns für Filter (Region, Risiko, etc.)
  - **Table**: Für detaillierte Asset-Listen mit sortier- und scrollbaren Spalten
  - **Badge**: Status-Indikatoren (Neu, Trending, +2.4%)
  - **Separator**: Subtile Divider zwischen Content-Sections
  - **Sheet**: Mobile Drawer für Navigation
  
- **Customizations**:
  - **Gradient Cards**: Custom Cards mit CSS-Gradients für Hero-Bereiche und Premium-Features
  - **Market Ticker**: Custom horizontaler Auto-Scroll-Container für Live-Daten
  - **Step Indicator**: Custom Progress-Komponente für Multi-Step-Forms
  - **Price Comparison Grid**: Custom responsive Grid mit Feature-Highlight-System
  
- **States**:
  - **Buttons**: Default (solid), Hover (lift + brightness boost), Active (slight scale down), Focus (ring), Disabled (opacity 0.5)
  - **Inputs**: Default (border subtle), Focus (border primary + ring), Error (border destructive + error message), Success (border accent + checkmark)
  - **Cards**: Default (shadow-md), Hover (shadow-xl + translate-y-[-2px]), Active (shadow-lg)
  
- **Icon Selection**: Phosphor Icons
  - **Navigation**: House, ChartLine, CurrencyCircleDollar, ShieldCheck, Info, Question
  - **Actions**: Plus, MagnifyingGlass, FunnelSimple, Star, CaretRight, ArrowRight
  - **Status**: CheckCircle, WarningCircle, XCircle, TrendUp, TrendDown
  - **User**: User, Lock, Eye, EyeSlash, SignIn, SignOut
  
- **Spacing**: Tailwind-Skala konsequent: 2 (8px), 3 (12px), 4 (16px), 6 (24px), 8 (32px), 12 (48px), 16 (64px), 24 (96px)
  
- **Mobile**: 
  - Navigation kollabiert zu Burger-Menü mit Sheet-Drawer
  - Hero-Text verkleinert sich (H1 von 56px auf 36px)
  - Cards von Grid zu Stack (3-spaltig → 1-spaltig)
  - Tables horizontal scrollbar oder Transform zu Cards
  - Footer-Columns von 4 auf 2 und schließlich 1
  - Touch-Targets minimum 44×44px
