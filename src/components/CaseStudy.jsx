const modules = [
  'Patient registration',
  'Appointments & scheduling',
  'Clinical documentation',
  'Physician orders',
  'Billing & revenue',
  'Pharmacy operations',
  'Laboratory workflows',
  'Clinical reporting',
  'Hospital administration',
]

export default function CaseStudy() {
  return (
    <section className="section" id="case-study">
      <div className="container">
        <p className="eyebrow">Featured Case Study</p>
        <h2>Hospital Management System &amp; custom EHR for a private hospital chain</h2>
        <div className="two-col case-body">
          <div className="prose">
            <p>
              For a private hospital chain in Bangalore, Notewell architected and delivered a
              comprehensive Hospital Management System (HMS) with a custom Electronic Health
              Record (EHR) — a single platform running the hospital&apos;s clinical, operational,
              and financial backbone.
            </p>
            <p>
              The system covers the complete patient journey and hospital operation: from the
              front desk to the pharmacy counter, from physician orders to lab results, from
              billing to executive reporting. Built on a resilient architecture, it keeps
              critical care workflows available around the clock.
            </p>
          </div>
          <div>
            <h3 className="modules-heading">Platform coverage</h3>
            <ul className="modules-list">
              {modules.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
