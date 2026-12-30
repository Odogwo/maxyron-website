import type { Metadata } from 'next';
import '../products/products.css';

export const metadata: Metadata = {
  title: 'MAPSA | MAXYRON',
  description: 'Explore the MAXYRON AI Products, Services and Business Agents Programme and express interest in an AI Readiness Assessment.',
  robots: { index: false, follow: false },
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
    <main className="editorial-page mapsa-page" id="main-content">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header">
        <div className="shell nav">
          <a className="wordmark" href="/" aria-label="MAXYRON home">
            <span className="mark">M<span>.</span></span><span>MAXYRON</span>
          </a>
          <nav aria-label="Main navigation"><a href="/">Home</a><a href="/services">Services</a><a href="/products">Products</a><a href="/mapsa" aria-current="page">MAPSA</a><a href="/learning">Learning</a><a href="/research">Research</a><a href="/spiritual-consciousness">Spiritual Consciousness</a><a href="/#work">Current work</a><a href="/#about">About</a><a href="mailto:hello@maxyron.com?subject=MAXYRON%20enquiry">Contact</a></nav>
        </div>
      </header>


        <section className="products-hero" aria-labelledby="mapsa-title">
          <div className="shell">
              <p className="eyebrow muted">MAPSA / COMMERCIAL PROGRAMME</p>
              <h1 id="mapsa-title">MAXYRON AI Products, Services and Business Agents Programme</h1>
            <p>MAPSA brings together software, consulting and task-focused AI agents to help organisations improve how they work.</p>
          </div>
        </section>

        <section className="section shell" aria-labelledby="commercial-areas">
          <h2 id="commercial-areas">Commercial areas</h2>
          <p>Explore three commercial areas. Offerings are subject to scoping and validation; this is a programme overview, not a catalogue of released products.</p>
          <div className="product-candidate-grid">
            <article className="product-candidate">
              <h3>AI Products</h3>
              <p>Explore reusable tools that support research, knowledge work and AI verification.</p>
              <a className="text-link dark-link" href="/products">Browse products</a>
            </article>
            <article className="product-candidate">
              <h3>AI Services</h3>
              <p>Get help identifying where AI could be useful, mapping workflows and designing an implementation.</p>
              <a className="text-link dark-link" href="/services">Browse services</a>
            </article>
            <article className="product-candidate">
              <h3>Business Agents</h3>
              <p>Discuss agents that can assist with specific tasks such as answering routine enquiries or preparing research briefs.</p>
              <a className="text-link dark-link" href="/services#ai-engineering">Explore agent development</a>
            </article>
          </div>
        </section>

        <section className="section shell" aria-labelledby="workstreams">
          <h2 id="workstreams">From opportunity to working systems.</h2>
          <p>Two complementary workstreams support all three commercial areas. They are not additional product categories.</p>
          <div className="product-candidate-grid">
            <article className="product-candidate">
              <h3>Content &amp; Commercial Development</h3>
              <p>Understand practical needs, define suitable offerings and clarify the scope and expected outcomes.</p>
            </article>
            <article className="product-candidate">
              <h3>Engineering &amp; Website</h3>
              <p>Design, build, test and communicate solutions, with evidence and release review before wider availability.</p>
            </article>
          </div>
        </section>

        <section className="section shell" aria-labelledby="enterprise-capability">
          <div className="section-heading">
            <div>
              <p className="eyebrow muted">ENTERPRISE CAPABILITY DEVELOPMENT</p>
              <h2 id="enterprise-capability">MAPSA-SAP</h2>
            </div>
            <p>MAPSA’s Enterprise Systems and AI Integration subprogramme develops capability in SAP foundations, SAP Basis, SAP Business Technology Platform and enterprise AI. This is capability development, not an announced SAP certification or commercial integration service.</p>
          </div>
        </section>

        <section className="contact-section" aria-labelledby="assessment-title">
          <div className="shell contact-inner">
            <div>
              <h2 id="assessment-title">AI Readiness Assessment</h2>
              <p>We invite enquiries about a proposed assessment of one recurring workflow. If a task takes too much time or causes repeated errors, tell us how your team handles it today.</p>
            </div>
            <a className="button light" href={assessmentEmail}>Express interest by email <span aria-hidden="true">↗</span></a>
          </div>
        </section>
    </main>
  );
}
