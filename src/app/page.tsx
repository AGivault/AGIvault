import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="grid-bg min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-16">

        {/* Header */}
        <header className="flex justify-between items-center mb-24">
          <div className="flex items-center gap-3">
            <Image src="/logo.svg" alt="AGIvault" width={36} height={36} />
            <span className="text-xl font-black tracking-tight">
              AGI<span className="text-indigo-400">vault</span>
            </span>
          </div>
          <div className="font-mono text-xs text-indigo-400 border border-indigo-400/30 px-3 py-1.5 rounded">
            BUILT ON CONWAY
          </div>
        </header>

        {/* Hero */}
        <section className="text-center mb-24">
          <p className="font-mono text-xs text-indigo-400 tracking-widest mb-6 uppercase">
            Autonomous Token Guardian
          </p>
          <h1 className="text-7xl font-black tracking-tight mb-6 leading-none">
            Your vault.<br />
            <span className="text-indigo-400">AGI</span> watches it.
          </h1>
          <p className="text-lg text-[var(--muted)] max-w-md mx-auto mb-10 leading-relaxed">
            An autonomous agent that monitors your vesting tokens 24/7 —
            whale alerts, rug detection, MC drops, unlock warnings. No humans. Just AGI.
          </p>
          <Link
            href="/dashboard"
            className="inline-block bg-indigo-500 hover:bg-indigo-400 text-white font-bold px-8 py-3.5 rounded-lg transition-colors"
          >
            Open Vault →
          </Link>
        </section>

        {/* Features */}
        <section className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-24">
          {[
            { icon: '📉', title: 'MC Drop Alerts', desc: 'Get notified the moment market cap drops beyond your threshold' },
            { icon: '🐋', title: 'Whale Tracker', desc: 'Detect large wallet movements and dev wallet activity instantly' },
            { icon: '🔓', title: 'Vesting Unlocks', desc: 'Never miss an unlock date — get warned days before it happens' },
            { icon: '🔥', title: 'Rug Radar', desc: 'AI-powered risk scoring that flags suspicious on-chain behavior' },
            { icon: '📰', title: 'Project Intel', desc: 'News, team activity, and sentiment — all in one feed' },
            { icon: '⚡', title: 'Conway Powered', desc: 'Runs 24/7 on Conway Cloud — autonomous infra, zero downtime' },
          ].map((f) => (
            <div
              key={f.title}
              className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-5 hover:border-indigo-500/40 transition-colors"
            >
              <div className="text-2xl mb-3">{f.icon}</div>
              <div className="font-bold text-sm mb-1">{f.title}</div>
              <div className="font-mono text-xs text-[var(--muted)] leading-relaxed">{f.desc}</div>
            </div>
          ))}
        </section>

        {/* Conway section */}
        <section className="bg-indigo-500/5 border border-indigo-500/20 rounded-2xl p-8 mb-24">
          <div className="text-2xl font-black text-indigo-400 mb-3">Built on Conway</div>
          <p className="text-[var(--muted)] leading-relaxed mb-6 max-w-xl">
            AGIvault runs entirely on <a href="https://conway.tech" className="text-indigo-400 hover:underline" target="_blank">Conway</a> —
            the permissionless infrastructure layer for autonomous AI agents. Conway provides the Linux VMs,
            domain registration, and compute that keep AGIvault alive 24/7 without any human involvement.
            The agent pays its own Conway bills with the USDC it earns from subscriptions.
          </p>
          <div className="flex flex-wrap gap-2">
            {['Conway Cloud — Linux VMs', 'Conway Domains — DNS', 'Conway Compute — AI Inference', 'x402 — USDC Payments'].map((p) => (
              <span key={p} className="font-mono text-xs text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1.5 rounded-full">
                {p}
              </span>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section className="text-center mb-24">
          <p className="font-mono text-xs text-[var(--muted)] tracking-widest mb-3 uppercase">Pricing</p>
          <div className="text-5xl font-black mb-3">
            <span className="text-indigo-400">0.10</span>
            <span className="text-2xl text-[var(--muted)] ml-2">USDC / token / month</span>
          </div>
          <p className="font-mono text-xs text-[var(--muted)]">
            Paid in USDC on Base · x402 protocol · no signup required
          </p>
        </section>

        {/* Footer */}
        <footer className="text-center border-t border-[var(--border)] pt-10">
          <p className="font-mono text-xs text-[var(--muted)]">
            Watched by AGI. Powered by{' '}
            <a href="https://conway.tech" className="text-indigo-400 hover:underline" target="_blank">Conway</a>.
          </p>
        </footer>

      </div>
    </main>
  )
}
