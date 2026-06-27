export type PageRoute = 
  | 'home'
  | 'markets'
  | 'pricing'
  | 'security'
  | 'about'
  | 'help'
  | 'login'
  | 'register'
  | 'legal-imprint'
  | 'legal-privacy'
  | 'legal-risk';

export interface Asset {
  id: string;
  name: string;
  ticker: string;
  price: number;
  change24h: number;
  change7d: number;
  marketCap: string;
  category: 'stocks' | 'etfs' | 'crypto' | 'commodities';
  trending?: boolean;
}

export interface MarketTickerItem {
  ticker: string;
  name: string;
  price: number;
  change: number;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}
