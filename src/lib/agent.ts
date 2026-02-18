/**
 * AGIvault monitoring agent
 * Runs autonomously on Conway Cloud VM
 * Monitors tokens, detects anomalies, sends alerts
 */

import { conway } from './conway'
import type { WatchedToken, Alert, TokenMetrics } from '@/types'

export class VaultAgent {
  private vmId: string | null = null
  private isRunning = false

  /**
   * Bootstrap the agent on Conway Cloud
   * Self-deploys, self-configures, self-funds
   */
  async bootstrap() {
    console.log('[AGIvault] Bootstrapping on Conway Cloud...')

    // Spin up VM via Conway
    const vm = await conway.createVM({
      name: 'agivault-agent',
      region: 'us-east-1',
      size: 'small',
    })

    this.vmId = vm.id
    this.isRunning = true

    console.log(`[AGIvault] Agent live on Conway VM: ${vm.id}`)
    return vm
  }

  /**
   * Main monitoring loop — runs 24/7 on Conway VM
   */
  async monitorToken(watchedToken: WatchedToken): Promise<Alert[]> {
    const alerts: Alert[] = []

    const metrics = await this.fetchMetrics(watchedToken.token.address)
    if (!metrics) return alerts

    // Check price drop
    if (metrics.priceChange24h <= -watchedToken.alertConfig.priceDropThreshold) {
      alerts.push({
        id: crypto.randomUUID(),
        type: 'price_drop',
        severity: metrics.priceChange24h <= -30 ? 'critical' : 'high',
        title: `${watchedToken.token.symbol} dropped ${Math.abs(metrics.priceChange24h).toFixed(1)}%`,
        message: `Market cap is now $${(metrics.marketCap / 1e6).toFixed(2)}M. Consider reviewing your position.`,
        tokenSymbol: watchedToken.token.symbol,
        timestamp: new Date(),
        read: false,
      })
    }

    // Check volume drop
    if (metrics.volumeChange24h <= -watchedToken.alertConfig.volumeDropThreshold) {
      alerts.push({
        id: crypto.randomUUID(),
        type: 'volume_drop',
        severity: 'medium',
        title: `${watchedToken.token.symbol} volume dropped ${Math.abs(metrics.volumeChange24h).toFixed(1)}%`,
        message: `Volume is now $${(metrics.volume24h / 1e3).toFixed(1)}K in 24h. Low activity detected.`,
        tokenSymbol: watchedToken.token.symbol,
        timestamp: new Date(),
        read: false,
      })
    }

    // Check vesting unlock
    if (watchedToken.vestingSchedule) {
      const daysUntilUnlock = Math.ceil(
        (watchedToken.vestingSchedule.nextUnlockDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
      )
      if (daysUntilUnlock <= watchedToken.alertConfig.unlockWarningDays) {
        alerts.push({
          id: crypto.randomUUID(),
          type: 'unlock_soon',
          severity: daysUntilUnlock <= 1 ? 'critical' : 'high',
          title: `Vesting unlocks in ${daysUntilUnlock} day${daysUntilUnlock === 1 ? '' : 's'}`,
          message: `${watchedToken.vestingSchedule.nextUnlockAmount} ${watchedToken.token.symbol} will be unlocked soon.`,
          tokenSymbol: watchedToken.token.symbol,
          timestamp: new Date(),
          read: false,
        })
      }
    }

    return alerts
  }

  /**
   * Use Conway Compute to run AI analysis on token health
   */
  async analyzeTokenHealth(token: WatchedToken): Promise<string> {
    const prompt = `
      Analyze the health of token ${token.token.symbol} with these metrics:
      - Market Cap: $${token.metrics?.marketCap}
      - 24h Change: ${token.metrics?.priceChange24h}%
      - Volume: $${token.metrics?.volume24h}
      - Holders: ${token.metrics?.holders}

      Give a concise risk assessment in 2-3 sentences.
    `

    const result = await conway.runInference(prompt)
    return result.text
  }

  private async fetchMetrics(tokenAddress: string): Promise<TokenMetrics | null> {
    // In production: fetch from DexScreener, CoinGecko, or on-chain
    return null
  }
}

export const vaultAgent = new VaultAgent()
