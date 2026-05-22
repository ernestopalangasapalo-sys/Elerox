export type BrokerType = 'quotex' | 'pocket_option' | 'iq_option' | 'olymp_trade' | 'binomo';

export interface Broker {
  id: BrokerType;
  name: string;
  logoUrl: string;
  minDeposit: number;
  rating: number;
  features: string[];
}

export type AccountType = 'demo' | 'real';

export interface BrokerConnection {
  broker: BrokerType;
  accountType: AccountType;
  email: string;
  isConnected: boolean;
  balance: number;
}

export interface BotConfig {
  isActive: boolean;
  strategy: 'standard' | 'soros' | 'sorosgale' | 'martingale';
  martingaleSteps: 0 | 1 | 2;
  riskLevel: 'conservative' | 'moderate' | 'aggressive';
  tradeAmount: number;
  takeProfit: number;
  stopLoss: number;
  expiryTime: 1 | 5 | 15; // in minutes
}

export interface Candle {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  indicator?: 'buy' | 'sell' | null;
}

export interface Signal {
  id: string;
  asset: string;
  direction: 'CALL' | 'PUT';
  time: string;
  expiry: string;
  assertiveness: number;
  status: 'pending' | 'win' | 'loss' | 'active';
}

export interface TradeLog {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'trade-win' | 'trade-loss';
}

export interface TradingStats {
  dailyProfit: number;
  winRate: number;
  totalTrades: number;
  wins: number;
  losses: number;
  currentStreak: number;
}
