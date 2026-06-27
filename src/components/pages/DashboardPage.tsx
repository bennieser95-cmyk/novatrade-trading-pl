import { useState, useEffect } from 'react'
import { PageRoute, PortfolioHolding, Transaction, UserProfile } from '@/types'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  TrendUp, 
  TrendDown, 
  Wallet, 
  ChartLine, 
  Clock,
  ArrowRight,
  Plus,
  User,
  ShieldCheck,
  Download,
  Bell
} from '@phosphor-icons/react'
import { useKV } from '@github/spark/hooks'
import { cn } from '@/lib/utils'

interface DashboardPageProps {
  onNavigate: (page: PageRoute) => void
}

export default function DashboardPage({ onNavigate }: DashboardPageProps) {
  const [holdings] = useKV<PortfolioHolding[]>('portfolio-holdings', [])
  const [transactions] = useKV<Transaction[]>('transactions', [])
  const [userProfile] = useKV<UserProfile>('user-profile', {
    name: 'Max Mustermann',
    email: 'max.mustermann@example.com',
    accountTier: 'plus',
    verified: true,
    memberSince: new Date('2023-06-15')
  })

  const [selectedTab, setSelectedTab] = useState('overview')

  const totalPortfolioValue = holdings.reduce((sum, h) => sum + h.currentValue, 0)
  const totalInvested = holdings.reduce((sum, h) => sum + (h.shares * h.avgBuyPrice), 0)
  const totalReturn = totalPortfolioValue - totalInvested
  const totalReturnPercent = totalInvested > 0 ? (totalReturn / totalInvested) * 100 : 0

  const isPositive = totalReturn >= 0

  const recentTransactions = transactions
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5)

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2
    }).format(value)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(new Date(date))
  }

  useEffect(() => {
    if (holdings.length === 0) {
      const mockHoldings: PortfolioHolding[] = [
        {
          id: '1',
          asset: {
            id: 'btc',
            name: 'Bitcoin',
            ticker: 'BTC',
            price: 42350.00,
            change24h: 2.4,
            change7d: 5.8,
            marketCap: '€826 Mrd.',
            category: 'crypto'
          },
          shares: 0.25,
          avgBuyPrice: 38000.00,
          currentValue: 10587.50,
          totalReturn: 1087.50,
          totalReturnPercent: 11.45
        },
        {
          id: '2',
          asset: {
            id: 'aapl',
            name: 'Apple Inc.',
            ticker: 'AAPL',
            price: 178.50,
            change24h: 1.2,
            change7d: 3.4,
            marketCap: '€2.8 Bio.',
            category: 'stocks'
          },
          shares: 50,
          avgBuyPrice: 165.00,
          currentValue: 8925.00,
          totalReturn: 675.00,
          totalReturnPercent: 8.18
        },
        {
          id: '3',
          asset: {
            id: 'msci-world',
            name: 'iShares MSCI World',
            ticker: 'EUNL',
            price: 82.40,
            change24h: 0.8,
            change7d: 2.1,
            marketCap: '€67 Mrd.',
            category: 'etfs'
          },
          shares: 100,
          avgBuyPrice: 75.00,
          currentValue: 8240.00,
          totalReturn: 740.00,
          totalReturnPercent: 9.87
        }
      ]

      const mockTransactions: Transaction[] = [
        {
          id: 't1',
          type: 'buy',
          asset: mockHoldings[0].asset,
          shares: 0.1,
          price: 42350.00,
          total: 4235.00,
          date: new Date('2024-01-15'),
          status: 'completed'
        },
        {
          id: 't2',
          type: 'buy',
          asset: mockHoldings[2].asset,
          shares: 50,
          price: 82.40,
          total: 4120.00,
          date: new Date('2024-01-12'),
          status: 'completed'
        },
        {
          id: 't3',
          type: 'sell',
          asset: mockHoldings[1].asset,
          shares: 10,
          price: 178.50,
          total: 1785.00,
          date: new Date('2024-01-10'),
          status: 'completed'
        }
      ]
    }
  }, [holdings])

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Willkommen zurück, {userProfile.name}</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="icon">
              <Bell weight="bold" />
            </Button>
            <Button variant="outline" size="icon">
              <Download weight="bold" />
            </Button>
            <Avatar className="h-10 w-10">
              <AvatarImage src={userProfile.avatarUrl} />
              <AvatarFallback className="bg-primary text-primary-foreground">
                {userProfile.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 gradient-card border-0 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-muted-foreground">Gesamtwert Portfolio</p>
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Wallet className="text-primary" weight="bold" size={20} />
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-foreground">{formatCurrency(totalPortfolioValue)}</p>
              <div className="flex items-center gap-2">
                {isPositive ? (
                  <TrendUp className="text-accent" weight="bold" size={18} />
                ) : (
                  <TrendDown className="text-destructive" weight="bold" size={18} />
                )}
                <span className={cn(
                  "text-sm font-semibold",
                  isPositive ? "text-accent" : "text-destructive"
                )}>
                  {isPositive ? '+' : ''}{formatCurrency(totalReturn)} ({totalReturnPercent.toFixed(2)}%)
                </span>
              </div>
            </div>
          </Card>

          <Card className="p-6 hover:shadow-xl transition-shadow duration-200">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-muted-foreground">Investiert</p>
              <div className="h-10 w-10 rounded-xl bg-secondary/30 flex items-center justify-center">
                <ChartLine className="text-secondary-foreground" weight="bold" size={20} />
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-foreground">{formatCurrency(totalInvested)}</p>
              <p className="text-sm text-muted-foreground">{holdings.length} Positionen</p>
            </div>
          </Card>

          <Card className="p-6 hover:shadow-xl transition-shadow duration-200">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-muted-foreground">Account Status</p>
              <div className="h-10 w-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <ShieldCheck className="text-accent" weight="bold" size={20} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="capitalize">
                  {userProfile.accountTier}
                </Badge>
                {userProfile.verified && (
                  <Badge variant="outline" className="border-accent text-accent">
                    Verifiziert
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                Mitglied seit {formatDate(userProfile.memberSince)}
              </p>
            </div>
          </Card>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="bg-muted">
            <TabsTrigger value="overview">Übersicht</TabsTrigger>
            <TabsTrigger value="holdings">Positionen</TabsTrigger>
            <TabsTrigger value="transactions">Transaktionen</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold">Deine Positionen</h2>
                <Button onClick={() => onNavigate('markets')}>
                  <Plus weight="bold" className="mr-2" />
                  Neue Position
                </Button>
              </div>

              <div className="space-y-4">
                {holdings.length === 0 ? (
                  <div className="text-center py-12">
                    <ChartLine size={48} className="mx-auto text-muted-foreground mb-4" weight="thin" />
                    <h3 className="text-lg font-semibold mb-2">Noch keine Positionen</h3>
                    <p className="text-muted-foreground mb-6">
                      Starte jetzt mit deiner ersten Investition
                    </p>
                    <Button onClick={() => onNavigate('markets')}>
                      Märkte erkunden
                      <ArrowRight weight="bold" className="ml-2" />
                    </Button>
                  </div>
                ) : (
                  holdings.map((holding) => (
                    <div
                      key={holding.id}
                      className="flex items-center justify-between p-4 rounded-xl border border-border hover:bg-muted/50 transition-colors duration-200"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                          <span className="text-lg font-bold text-primary">
                            {holding.asset.ticker.substring(0, 2)}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{holding.asset.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {holding.shares} {holding.shares === 1 ? 'Aktie' : 'Anteile'} · Ø {formatCurrency(holding.avgBuyPrice)}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-foreground">{formatCurrency(holding.currentValue)}</p>
                        <div className="flex items-center justify-end gap-1">
                          {holding.totalReturnPercent >= 0 ? (
                            <TrendUp className="text-accent" weight="bold" size={14} />
                          ) : (
                            <TrendDown className="text-destructive" weight="bold" size={14} />
                          )}
                          <span className={cn(
                            "text-sm font-medium",
                            holding.totalReturnPercent >= 0 ? "text-accent" : "text-destructive"
                          )}>
                            {holding.totalReturnPercent >= 0 ? '+' : ''}{holding.totalReturnPercent.toFixed(2)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold">Letzte Transaktionen</h2>
                <Button variant="ghost" onClick={() => setSelectedTab('transactions')}>
                  Alle ansehen
                  <ArrowRight weight="bold" className="ml-2" />
                </Button>
              </div>

              <div className="space-y-3">
                {recentTransactions.length === 0 ? (
                  <div className="text-center py-8">
                    <Clock size={40} className="mx-auto text-muted-foreground mb-3" weight="thin" />
                    <p className="text-muted-foreground">Keine Transaktionen vorhanden</p>
                  </div>
                ) : (
                  recentTransactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-border"
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "h-10 w-10 rounded-lg flex items-center justify-center",
                          transaction.type === 'buy' ? "bg-accent/10" : "bg-destructive/10"
                        )}>
                          {transaction.type === 'buy' ? (
                            <TrendUp className="text-accent" weight="bold" size={18} />
                          ) : (
                            <TrendDown className="text-destructive" weight="bold" size={18} />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">
                            {transaction.type === 'buy' ? 'Kauf' : 'Verkauf'} · {transaction.asset.name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {formatDate(transaction.date)}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-foreground">
                          {transaction.type === 'buy' ? '-' : '+'}{formatCurrency(transaction.total)}
                        </p>
                        <Badge variant={transaction.status === 'completed' ? 'secondary' : 'outline'} className="text-xs">
                          {transaction.status === 'completed' ? 'Abgeschlossen' : transaction.status === 'pending' ? 'Ausstehend' : 'Storniert'}
                        </Badge>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="holdings" className="space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-6">Alle Positionen</h2>
              
              <div className="space-y-4">
                {holdings.length === 0 ? (
                  <div className="text-center py-16">
                    <Wallet size={56} className="mx-auto text-muted-foreground mb-4" weight="thin" />
                    <h3 className="text-xl font-semibold mb-2">Dein Portfolio ist leer</h3>
                    <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                      Entdecke tausende Assets und starte deine Investmentreise mit NOVATRADE
                    </p>
                    <Button size="lg" onClick={() => onNavigate('markets')}>
                      Jetzt investieren
                      <ArrowRight weight="bold" className="ml-2" />
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {holdings.map((holding) => (
                      <Card key={holding.id} className="p-5 hover:shadow-md transition-all duration-200">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-4">
                            <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                              <span className="text-xl font-bold text-primary-foreground">
                                {holding.asset.ticker.substring(0, 2)}
                              </span>
                            </div>
                            <div>
                              <h3 className="text-lg font-semibold text-foreground">{holding.asset.name}</h3>
                              <p className="text-sm text-muted-foreground">{holding.asset.ticker}</p>
                            </div>
                          </div>
                          <Badge className={cn(
                            holding.asset.category === 'crypto' && "bg-purple-500/10 text-purple-500",
                            holding.asset.category === 'stocks' && "bg-blue-500/10 text-blue-500",
                            holding.asset.category === 'etfs' && "bg-green-500/10 text-green-500",
                            holding.asset.category === 'commodities' && "bg-amber-500/10 text-amber-500"
                          )}>
                            {holding.asset.category === 'crypto' && 'Krypto'}
                            {holding.asset.category === 'stocks' && 'Aktie'}
                            {holding.asset.category === 'etfs' && 'ETF'}
                            {holding.asset.category === 'commodities' && 'Rohstoff'}
                          </Badge>
                        </div>

                        <Separator className="my-4" />

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Anteile</p>
                            <p className="font-semibold text-foreground">{holding.shares}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Ø Kaufpreis</p>
                            <p className="font-semibold text-foreground">{formatCurrency(holding.avgBuyPrice)}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Aktueller Wert</p>
                            <p className="font-semibold text-foreground">{formatCurrency(holding.currentValue)}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Gewinn/Verlust</p>
                            <div className="flex items-center gap-1">
                              <p className={cn(
                                "font-semibold",
                                holding.totalReturnPercent >= 0 ? "text-accent" : "text-destructive"
                              )}>
                                {holding.totalReturnPercent >= 0 ? '+' : ''}{formatCurrency(holding.totalReturn)}
                              </p>
                            </div>
                            <p className={cn(
                              "text-xs font-medium",
                              holding.totalReturnPercent >= 0 ? "text-accent" : "text-destructive"
                            )}>
                              {holding.totalReturnPercent >= 0 ? '+' : ''}{holding.totalReturnPercent.toFixed(2)}%
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-2 mt-4">
                          <Button size="sm" variant="outline" className="flex-1">
                            Nachkaufen
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1">
                            Verkaufen
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="transactions" className="space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-6">Transaktionshistorie</h2>
              
              <div className="space-y-3">
                {transactions.length === 0 ? (
                  <div className="text-center py-16">
                    <Clock size={56} className="mx-auto text-muted-foreground mb-4" weight="thin" />
                    <h3 className="text-xl font-semibold mb-2">Keine Transaktionen</h3>
                    <p className="text-muted-foreground">
                      Deine Käufe und Verkäufe erscheinen hier
                    </p>
                  </div>
                ) : (
                  transactions.map((transaction) => (
                    <Card key={transaction.id} className="p-4 hover:bg-muted/30 transition-colors duration-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={cn(
                            "h-12 w-12 rounded-xl flex items-center justify-center",
                            transaction.type === 'buy' ? "bg-accent/10" : "bg-destructive/10"
                          )}>
                            {transaction.type === 'buy' ? (
                              <TrendUp className="text-accent" weight="bold" size={22} />
                            ) : (
                              <TrendDown className="text-destructive" weight="bold" size={22} />
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-foreground">
                              {transaction.type === 'buy' ? 'Kauf' : 'Verkauf'}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {transaction.asset.name} · {transaction.shares} {transaction.shares === 1 ? 'Anteil' : 'Anteile'}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {formatDate(transaction.date)} · {formatCurrency(transaction.price)} pro Anteil
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={cn(
                            "text-lg font-bold",
                            transaction.type === 'buy' ? "text-foreground" : "text-accent"
                          )}>
                            {transaction.type === 'buy' ? '-' : '+'}{formatCurrency(transaction.total)}
                          </p>
                          <Badge 
                            variant={
                              transaction.status === 'completed' ? 'secondary' : 
                              transaction.status === 'pending' ? 'outline' : 
                              'destructive'
                            }
                            className="mt-1"
                          >
                            {transaction.status === 'completed' ? 'Abgeschlossen' : 
                             transaction.status === 'pending' ? 'Ausstehend' : 
                             'Storniert'}
                          </Badge>
                        </div>
                      </div>
                    </Card>
                  ))
                )}
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        <Card className="p-6 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-2">Upgrade auf Pro</h3>
              <p className="text-muted-foreground mb-4">
                Erhalte Zugang zu erweiterten Charts, Analysetools und niedrigeren Gebühren
              </p>
              <Button onClick={() => onNavigate('pricing')}>
                Tarife vergleichen
                <ArrowRight weight="bold" className="ml-2" />
              </Button>
            </div>
            <div className="hidden md:block">
              <ChartLine size={80} className="text-primary/20" weight="thin" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
