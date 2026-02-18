import { NextRequest, NextResponse } from 'next/server'

// GET /api/alerts — get alerts for a wallet
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const wallet = searchParams.get('wallet')
  const tokenSymbol = searchParams.get('token')

  if (!wallet) {
    return NextResponse.json({ error: 'wallet address required' }, { status: 400 })
  }

  // Mock alerts — in production: fetch from DB / agent
  const mockAlerts = [
    {
      id: '1',
      type: 'price_drop',
      severity: 'critical',
      title: 'TOKEN dropped 32.4%',
      message: 'Market cap fell from $12.4M to $8.3M in the last 24h.',
      tokenSymbol: tokenSymbol || 'TKN',
      timestamp: new Date(),
      read: false,
    },
    {
      id: '2',
      type: 'whale_move',
      severity: 'high',
      title: 'Whale sold 2.1% of supply',
      message: '0x3f4a...c91b sold 2,100,000 TKN (~$42,000) 3 hours ago.',
      tokenSymbol: tokenSymbol || 'TKN',
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
      read: false,
      txHash: '0xabc...def',
    },
    {
      id: '3',
      type: 'unlock_soon',
      severity: 'medium',
      title: 'Vesting unlocks in 2 days',
      message: '500,000 TKN will be unlocked on your vesting schedule.',
      tokenSymbol: tokenSymbol || 'TKN',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      read: true,
    },
  ]

  return NextResponse.json({
    alerts: mockAlerts,
    unreadCount: mockAlerts.filter((a) => !a.read).length,
  })
}

// PATCH /api/alerts — mark as read
export async function PATCH(req: NextRequest) {
  const body = await req.json()
  const { alertIds } = body

  return NextResponse.json({
    success: true,
    markedRead: alertIds,
  })
}
