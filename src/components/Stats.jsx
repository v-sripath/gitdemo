const stats = [
  {
    value: '95%',
    label: 'Improvement in platform availability through resilient architecture and infrastructure modernization',
  },
  {
    value: '18%',
    label: 'Gain in platform performance and operational resilience',
  },
  {
    value: 'End-to-end',
    label: 'Product lifecycle ownership — strategy, architecture, delivery, onboarding, and support',
  },
  {
    value: 'Enterprise',
    label: 'Production deployments of multi-tenant SaaS platforms, from concept to scale',
  },
]

export default function Stats() {
  return (
    <section className="stats" aria-label="Key results">
      <div className="container stats-grid">
        {stats.map((s) => (
          <div className="stat" key={s.value}>
            <div className="stat-value">{s.value}</div>
            <p className="stat-label">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
