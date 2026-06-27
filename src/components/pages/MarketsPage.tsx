import { useState } from 'react'
import { PageRoute, Asset } from '@/types'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { MagnifyingGlass, Star, TrendUp, TrendDown } from '@phosphor-icons/react'

interface MarketsPageProps {
  onNavigate: (page: PageRoute) => void
}

export default function MarketsPage({ onNavigate }: MarketsPageProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('stocks')

  const assets: Asset[] = [
    { id: '1', name: 'Apple Inc.', ticker: 'AAPL', price: 178.34, change24h: 2.45, change7d: 5.12, marketCap: '2.8T', category: 'stocks', trending: true },
    { id: '2', name: 'Microsoft Corp.', ticker: 'MSFT', price: 398.21, change24h: 1.23, change7d: 3.45, marketCap: '2.9T', category: 'stocks' },
    { id: '3', name: 'Tesla Inc.', ticker: 'TSLA', price: 234.56, change24h: -1.34, change7d: 2.34, marketCap: '745B', category: 'stocks', trending: true },
    { id: '4', name: 'Amazon.com Inc.', ticker: 'AMZN', price: 156.78, change24h: 0.89, change7d: -0.45, marketCap: '1.6T', category: 'stocks' },
    { id: '5', name: 'Vanguard S&P 500 ETF', ticker: 'VOO', price: 432.10, change24h: 0.76, change7d: 1.98, marketCap: '380B', category: 'etfs' },
    { id: '6', name: 'iShares MSCI World', ticker: 'URTH', price: 134.56, change24h: 0.54, change7d: 2.34, marketCap: '12B', category: 'etfs' },
    { id: '7', name: 'Bitcoin', ticker: 'BTC', price: 67234.56, change24h: 3.45, change7d: 8.23, marketCap: '1.3T', category: 'crypto', trending: true },
    { id: '8', name: 'Ethereum', ticker: 'ETH', price: 3842.21, change24h: 2.12, change7d: 6.78, marketCap: '461B', category: 'crypto', trending: true },
    { id: '9', name: 'Gold', ticker: 'XAU', price: 2387.45, change24h: 1.23, change7d: 2.45, marketCap: '14T', category: 'commodities' },
    { id: '10', name: 'Silber', ticker: 'XAG', price: 28.45, change24h: 0.87, change7d: 1.23, marketCap: '1.6T', category: 'commodities' },
  ]

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          asset.ticker.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTab = activeTab === 'all' || asset.category === activeTab
    return matchesSearch && matchesTab
  })

  const trendingAssets = assets.filter(a => a.trending)

  return (
    <div className="w-full py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Märkte</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Entdecken Sie tausende Assets aus verschiedenen Anlageklassen
          </p>

          <div className="mb-6">
            <div className="relative">
              <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Nach Asset suchen..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="stocks">Aktien</TabsTrigger>
              <TabsTrigger value="etfs">ETFs</TabsTrigger>
              <TabsTrigger value="crypto">Krypto</TabsTrigger>
              <TabsTrigger value="commodities">Rohstoffe</TabsTrigger>
              <TabsTrigger value="all">Alle</TabsTrigger>
            </TabsList>
          </Tabs>

          {trendingAssets.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <TrendUp weight="duotone" className="text-accent" />
                Trending
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trendingAssets.map((asset) => (
                  <Card key={asset.id} className="p-4 hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{asset.name}</h3>
                          <Badge variant="secondary" className="text-xs">Trending</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{asset.ticker}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">€{asset.price.toLocaleString()}</div>
                        <div className={`text-sm flex items-center gap-1 ${asset.change24h >= 0 ? 'text-accent' : 'text-destructive'}`}>
                          {asset.change24h >= 0 ? <TrendUp /> : <TrendDown />}
                          {asset.change24h >= 0 ? '+' : ''}{asset.change24h.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="text-xl font-semibold mb-4">Alle Assets</h2>
            <div className="border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="text-left text-sm text-muted-foreground">
                      <th className="p-4">Name</th>
                      <th className="p-4">Ticker</th>
                      <th className="p-4 text-right">Preis</th>
                      <th className="p-4 text-right">24h</th>
                      <th className="p-4 text-right">7d</th>
                      <th className="p-4 text-right">Marktkapitalisierung</th>
                      <th className="p-4"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAssets.map((asset) => (
                      <tr key={asset.id} className="border-t hover:bg-muted/30 transition-colors">
                        <td className="p-4 font-medium">{asset.name}</td>
                        <td className="p-4 text-muted-foreground">{asset.ticker}</td>
                        <td className="p-4 text-right font-semibold">€{asset.price.toLocaleString()}</td>
                        <td className={`p-4 text-right ${asset.change24h >= 0 ? 'text-accent' : 'text-destructive'}`}>
                          {asset.change24h >= 0 ? '+' : ''}{asset.change24h.toFixed(2)}%
                        </td>
                        <td className={`p-4 text-right ${asset.change7d >= 0 ? 'text-accent' : 'text-destructive'}`}>
                          {asset.change7d >= 0 ? '+' : ''}{asset.change7d.toFixed(2)}%
                        </td>
                        <td className="p-4 text-right text-muted-foreground">€{asset.marketCap}</td>
                        <td className="p-4">
                          <Button variant="ghost" size="icon">
                            <Star />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="mt-12 p-6 rounded-lg bg-muted/30 border">
            <p className="text-sm text-muted-foreground">
              <strong>Risikohinweis:</strong> Der Handel mit Finanzinstrumenten birgt Risiken. Vergangene Wertentwicklungen sind keine Garantie für zukünftige Erträge. Bitte informieren Sie sich vor jeder Investition umfassend.
            </p>
          </div>

          <div className="mt-8 text-center">
            <Button size="lg" onClick={() => onNavigate('register')}>
              Konto eröffnen
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
