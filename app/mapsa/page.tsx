import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'MAPSA | MAXYRON',
  description: 'Explore the MAXYRON AI Products, Services and Business Agents Programme and express interest in an AI Readiness Assessment.',
  alternates: { canonical: '/mapsa' },
  openGraph: {
    title: 'MAPSA | MAXYRON',
    description: 'AI products, services and business agents from MAXYRON.',
    url: '/mapsa',
  },
};

const assessmentEmail = 'mailto:hello@maxyron.com?subject=MAPSA%20AI%20Readiness%20Assessment%20enquiry';

export default function MapsaPage() {
  return (
    <>
      <header className="site-header">
        <div className="shell nav">
          <a className="wordmark" href="/" aria-label="MAXYRON home">
            <span className="mark">M<span>.</span></span><span>MAXYRON</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="/">Home</a>
            <a href="/mapsa" aria-current="page">MAPSA</a>
            <a href="/products">Products</a>
            <a href="/services">Services</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="section shell" aria-labelledby="mapsa-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow muted">MAPSA</p>
              <h1 id="mapsa-title">MAXYRON AI Products, Services and Business Agents Programme</h1>
            </div>
            <p>MAPSA brings together software, consulting and task-focused AI agents to help organisations improve how they work.</p>
          </div>
        </section>

        <section className="section shell" aria-label="MAPSA programme areas">
          <div className="service-grid">
            <article className="service">
              <h2>AI Products</h2>
              <p>Explore reusable tools that support research, knowledge work and AI verification.</p>
              <a className="text-link dark-link" href="/products">Browse products</a>
            </article>
            <article className="service">
              <h2>AI Services</h2>
              <p>Get help identifying where AI could be useful, mapping workflows and designing an implementation.</p>
              <a className="text-link dark-link" href="/services">Browse services</a>
            </article>
            <article className="service">
              <h2>Business Agents</h2>
              <p>Discuss agents that can assist with specific tasks such as answering routine enquiries or preparing research briefs.</p>
              <a className="text-link dark-link" href="/services#ai-engineering">Explore agent development</a>
            </article>
          </div>
        </section>

        <section className="contact-section" aria-labelledby="assessment-title">
          <div className="shell contact-inner">
            <div>
              <h2 id="assessment-title">AI Readiness Assessment</h2>
              <p>We’re speaking with businesses about a proposed assessment of one recurring workflow. If a task takes too much time or causes repeated errors, tell us how your team handles it today.</p>
            </div>
            <a className="button light" href={assessmentEmail}>Express interest by email <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>
    </>
  );
}
