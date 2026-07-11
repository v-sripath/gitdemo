const services = [
  {
    title: 'Multi-Tenant SaaS Platforms',
    body: 'Scalable, secure multi-tenant architectures taken from concept to enterprise production deployment — designed for growth from day one.',
    icon: 'M4 7h16M4 12h16M4 17h10',
  },
  {
    title: 'Healthcare & EHR Systems',
    body: 'Comprehensive Hospital Management Systems and custom EHR platforms covering the full clinical and administrative workflow of modern hospitals.',
    icon: 'M12 4v16M4 12h16',
  },
  {
    title: 'Configurable Enterprise Platforms',
    body: 'Highly configurable platforms that adapt to complex customer workflows and support large-scale integrations across the enterprise.',
    icon: 'M12 6a6 6 0 100 12 6 6 0 000-12zM12 2v2M12 20v2M2 12h2M20 12h2',
  },
  {
    title: 'Resilient Architecture & Modernization',
    body: 'Infrastructure modernization and resilient system design that delivered a 95% improvement in platform availability for our customers.',
    icon: 'M5 13l4 4L19 7',
  },
  {
    title: 'Engineering Leadership',
    body: 'We scale and lead high-performing engineering organizations while maintaining execution velocity and uncompromising product quality.',
    icon: 'M17 20v-2a4 4 0 00-8 0v2M12 4a4 4 0 110 8 4 4 0 010-8z',
  },
  {
    title: 'End-to-End Product Delivery',
    body: 'Full ownership of the product lifecycle — strategy, architecture, sprint planning, delivery, onboarding, and ongoing support.',
    icon: 'M3 12a9 9 0 1018 0 9 9 0 00-18 0zM12 7v5l3 3',
  },
]

export default function Services() {
  return (
    <section className="section section-alt" id="services">
      <div className="container">
        <p className="eyebrow">What We Do</p>
        <h2>Capabilities that carry products from idea to enterprise scale</h2>
        <div className="card-grid">
          {services.map((s) => (
            <article className="card" key={s.title}>
              <svg
                className="card-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={s.icon} />
              </svg>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
