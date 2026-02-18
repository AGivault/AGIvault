export interface Token {
  address: string
  symbol: string
  name: string
  chain: 'base' | 'ethereum' | 'arbitrum' | 'polygon'
  decimals: number
}

export interface VestingSchedule {
  id: string
  token: Token
  totalAmount: string
  unlockedAmount: string
  lockedAmount: string
  startDate: Date
  endDate: Date
  cliffDate?: Date
  nextUnlockDate: Date
  nextUnlockAmount: string
  walletAddress: string
}

export interface TokenMetrics {
  address: string
  symbol: string
  marketCap: number
  marketCapChange24h: number
  price: number
  priceChange24h: number
  volume24h: number
  volumeChange24h: number
  holders: number
  liquidity: number
  fullyDilutedValuation: number
  circulatingSupply: number
  totalSupply: number
  updatedAt: Date
}

export interface WhaleAlert {
  id: string
  type: 'sell' | 'buy' | 'transfer'
  walletAddress: string
  amount: string
  amountUsd: number
  percentOfSupply: number
  txHash: string
  timestamp: Date
  isDevWallet: boolean
}

export interface ProjectInfo {
  name: string
  symbol: string
  description: string
  website?: string
  twitter?: string
  github?: string
  audit?: string
  launchDate: Date
  team: 'doxxed' | 'anonymous'
  riskScore: number // 0-100
  tags: string[]
}

export interface Alert {
  id: string
  type: 'price_drop' | 'whale_move' | 'unlock_soon' | 'dev_wallet' | 'volume_drop' | 'news'
  severity: 'low' | 'medium' | 'high' | 'critical'
  title: string
  message: string
  tokenSymbol: string
  timestamp: Date
  read: boolean
  txHash?: string
}

export interface WatchedToken {
  id: string
  token: Token
  vestingSchedule?: VestingSchedule
  metrics?: TokenMetrics
  projectInfo?: ProjectInfo
  alerts: Alert[]
  alertConfig: AlertConfig
  addedAt: Date
  subscriptionExpiresAt: Date
}

export interface AlertConfig {
  priceDropThreshold: number      // % drop to trigger alert
  whaleThreshold: number          // % of supply to trigger alert
  unlockWarningDays: number       // days before unlock to warn
  devWalletAlerts: boolean
  newsAlerts: boolean
  volumeDropThreshold: number
}

export interface AgentWallet {
  address: string
  balance: number                 // USDC
  totalEarned: number
  totalSpent: number
  lastTopUp: Date
}
