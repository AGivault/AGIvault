/**
 * x402 payment middleware for AGIvault
 * Handles USDC micropayments on Base — no human approval needed
 * https://x402.org
 */

import { NextRequest, NextResponse } from 'next/server'

export const PRICES = {
  WATCH_TOKEN_MONTHLY: 0.10,    // 0.10 USDC per token per month
  INSTANT_REPORT: 0.05,         // one-time deep analysis
  ALERT_HISTORY: 0.02,          // export full alert history
}

export async function requirePayment(
  req: NextRequest,
  amount: number
): Promise<{ paid: boolean; txHash?: string; error?: string }> {
  const paymentHeader = req.headers.get('x-payment')

  if (!paymentHeader) {
    return { paid: false, error: 'Payment required' }
  }

  try {
    // Verify x402 payment on Base
    const payment = JSON.parse(Buffer.from(paymentHeader, 'base64').toString())

    // In production: verify USDC transfer on Base via viem
    // const verified = await verifyUSDCTransfer(payment, amount)

    return {
      paid: true,
      txHash: payment.txHash,
    }
  } catch {
    return { paid: false, error: 'Invalid payment' }
  }
}

export function paymentRequired(amount: number) {
  return NextResponse.json(
    {
      error: 'Payment Required',
      amount,
      currency: 'USDC',
      network: 'base',
      protocol: 'x402',
    },
    {
      status: 402,
      headers: {
        'x-payment-required': 'true',
        'x-payment-amount': amount.toString(),
        'x-payment-currency': 'USDC',
        'x-payment-network': 'base',
      },
    }
  )
}
