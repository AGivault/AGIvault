import { NextRequest, NextResponse } from 'next/server'

// GET /api/token?address=0x...&chain=base
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const address = searchParams.get('address')
  const chain = searchParams.get('chain') || 'base'

  if (!address) {
    return NextResponse.json({ error: 'token address required' }, { status: 400 })
  }

  // In production: fetch from DexScreener, Moralis, or on-chain via viem
  const mockMetrics = {
    address,
    chain,
    symbol: 'TKN',
    name: 'Example Token',
    price: 0.0042,
    priceChange24h: -12.4,
    marketCap: 8_300_000,
    marketCapChange24h: -12.4,
    volume24h: 320_000,
    volumeChange24h: -45.2,
    holders: 2841,
    liquidity: 180_000,
    fullyDilutedValuation: 42_000_000,
    circulatingSupply: 1_976_190_476,
    totalSupply: 10_000_000_000,
    riskScore: 68,
    updatedAt: new Date(),
  }

  return NextResponse.json(mockMetrics)
}
