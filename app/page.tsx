const checks = [
  { name: 'Memory (QMD)', status: 'ok', detail: '11 docs indexed' },
  { name: 'Telegram Group', status: 'ok', detail: '3 topic threads active' },
  { name: 'GitHub (agentdoit)', status: 'ok', detail: 'Authenticated' },
  { name: 'Vercel', status: 'ok', detail: 'Deploy pipeline verified' },
  { name: 'Heartbeat Cron', status: 'ok', detail: 'Every 15 min' },
  { name: 'Nightly Review', status: 'ok', detail: '02:00 daily' },
  { name: 'Railway / Fly.io', status: 'pending', detail: 'Stage 2 — not yet' },
  { name: 'Stripe / Crypto', status: 'pending', detail: 'Stage 3 — not yet' },
]

export default function Home() {
  return (
    <main style={{ maxWidth: 600, margin: '0 auto', padding: '3rem 1.5rem' }}>
      <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Agent Status</h1>
      <p style={{ color: '#888', marginBottom: '2rem' }}>Infrastructure health at a glance</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {checks.map((c) => (
          <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', background: '#161616', borderRadius: 8, border: '1px solid #222' }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: c.status === 'ok' ? '#22c55e' : '#eab308', flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 500 }}>{c.name}</div>
              <div style={{ fontSize: '0.8rem', color: '#888' }}>{c.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
