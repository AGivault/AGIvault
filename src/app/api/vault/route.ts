import { NextRequest, NextResponse } from 'next/server'
import { requirePayment, paymentRequired, PRICES } from '@/lib/x402'
import { vaultAgent } from '@/lib/agent'

// POST /api/vault — add a token to watch
export async function POST(req: NextRequest) {
  // Require payment — 0.10 USDC/month per token
  const { paid, error } = await requirePayment(req, PRICES.WATCH_TOKEN_MONTHLY)

  if (!paid) {
    return paymentRequired(PRICES.WATCH_TOKEN_MONTHLY)
  }

  const body = await req.json()
  const { tokenAddress, chain, walletAddress, alertConfig } = body

  if (!tokenAddress || !chain) {
    return NextResponse.json({ error: 'tokenAddress and chain are required' }, { status: 400 })
  }

  // Bootstrap the agent on Conway Cloud if not running
  // await vaultAgent.bootstrap()

  return NextResponse.json({
    success: true,
    message: `Now watching ${tokenAddress} on ${chain}`,
    subscriptionExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    agentStatus: 'active',
    conwayVmId: 'vm_agivault_prod',
  })
}

// GET /api/vault — list watched tokens
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const walletAddress = searchParams.get('wallet')

  if (!walletAddress) {
    return NextResponse.json({ error: 'wallet address required' }, { status: 400 })
  }

  // In production: fetch from DB
  return NextResponse.json({
    watchedTokens: [],
    agentStatus: 'active',
    nextCheck: new Date(Date.now() + 5 * 60 * 1000),
  })
}
