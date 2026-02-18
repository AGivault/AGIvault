/**
 * Conway integration — AGIvault's infrastructure backbone
 * All VMs, domains, and compute run through Conway Cloud
 * https://conway.tech
 */

const CONWAY_API_KEY = process.env.CONWAY_API_KEY!
const CONWAY_API_URL = 'https://api.conway.tech'

export const conway = {
  /**
   * Spin up a Conway Cloud VM for the monitoring agent
   */
  async createVM(config: { name: string; region: string; size: string }) {
    const res = await fetch(`${CONWAY_API_URL}/cloud/sandboxes`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${CONWAY_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(config),
    })
    return res.json()
  },

  /**
   * Register a domain via Conway Domains
   */
  async registerDomain(domain: string) {
    const res = await fetch(`${CONWAY_API_URL}/domains/register`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${CONWAY_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ domain }),
    })
    return res.json()
  },

  /**
   * Run inference via Conway Compute
   */
  async runInference(prompt: string, model = 'claude-sonnet-4-6') {
    const res = await fetch(`${CONWAY_API_URL}/compute/inference`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${CONWAY_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt, model }),
    })
    return res.json()
  },

  /**
   * Execute a command in the agent's VM
   */
  async execCommand(vmId: string, command: string) {
    const res = await fetch(`${CONWAY_API_URL}/cloud/sandboxes/${vmId}/exec`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${CONWAY_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ command }),
    })
    return res.json()
  },
}
