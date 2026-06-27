export type PageRoute = 
  | 'home'
  | 'markets'
  | 'pricing'
  | 'security'
  | 'about'
  | 'help'
  | 'login'
  | 'register'
  | 'dashboard'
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

export interface PortfolioHolding {
  id: string;
  asset: Asset;
  shares: number;
  avgBuyPrice: number;
  currentValue: number;
  totalReturn: number;
  totalReturnPercent: number;
}

export interface Transaction {
  id: string;
  type: 'buy' | 'sell';
  asset: Asset;
  shares: number;
  price: number;
  total: number;
  date: Date;
  status: 'completed' | 'pending' | 'cancelled';
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl?: string;
  accountTier: 'free' | 'plus' | 'pro';
  verified: boolean;
  memberSince: Date;
}
