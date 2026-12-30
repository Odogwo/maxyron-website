import './homepage.css';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://maxyron.com/#organization',
  name: 'Maxyron',
  alternateName: 'MAXYRON',
  url: 'https://maxyron.com/',
  email: 'hello@maxyron.com',
  description: 'AI engineering, intelligent automation, research and knowledge systems.',
  knowsAbout: [
    'AI engineering',
    'Intelligent automation',
    'Research and analysis',
    'Knowledge architecture',
    'Decision support systems'
  ],
};

const services = [
  { number: '01', title: 'AI Engineering', detail: 'Design and development of AI applications, retrieval-augmented systems, task-focused agents and evaluation workflows, with attention to reliability, traceability and practical use.', tag: 'BUILD' },
  { number: '02', title: 'Intelligent Automation', detail: 'Workflow analysis and automation that connect existing tools, reduce repetitive work and introduce clear checks where human review or approval is needed.', tag: 'OPTIMIZE' },
  { number: '03', title: 'Knowledge Architecture', detail: 'Knowledge models, searchable repositories and decision-support structures that make important information easier to organize, retrieve, maintain and apply.', tag: 'ORGANIZE' },
  { number: '04', title: 'Research & Advisory', detail: 'Applied and academic research support, evidence reviews, data analysis, problem diagnosis and advisory reports that turn complex questions into defensible decisions.', tag: 'DECIDE' }
];
const approach = [
  { step: '01', name: 'Understand', description: 'Clarify the question, review available evidence and establish requirements, constraints and success criteria.' },
  { step: '02', name: 'Architect', description: 'Translate findings into an architecture, workflow or research plan with clear responsibilities and safeguards.' },
  { step: '03', name: 'Engineer', description: 'Develop the analysis, software or automation in manageable stages, checking assumptions and outputs as we go.' },
  { step: '04', name: 'Evolve', description: 'Review performance, document what was learned and refine the solution as requirements change.' }
];
export default function Home() {
  return <main id="main-content" className="homepage">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, '\\u003c') }} />
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <header className="site-header"><div className="shell nav">
      <a className="wordmark" href="/" aria-label="MAXYRON home"><span className="mark">M<span>.</span></span><span>MAXYRON</span></a>
      <nav aria-label="Main navigation"><a href="/" aria-current="page">Home</a><a href="/services">Services</a><a href="/products">Products</a><a href="/learning">Learning</a><a href="/research">Research</a><a href="/spiritual-consciousness">Spiritual Consciousness</a><a href="#work">Current work</a><a href="#about">About</a><a href="/infrastructure" aria-label="Infrastructure — private owner access">Infrastructure (private)</a><a href="mailto:hello@maxyron.com?subject=MAXYRON%20enquiry">Contact</a></nav>
      <a className="nav-cta" href="mailto:hello@maxyron.com?subject=MAXYRON%20enquiry">Start a conversation</a>
    </div></header>
    <section className="hero shell" aria-labelledby="hero-heading">
      <div className="hero-content">
        <p className="eyebrow"><span className="pulse"/> ENGINEERING INTELLIGENT SYSTEMS</p>
        <h1 id="hero-heading">We turn complex knowledge into <em>working systems.</em></h1>
        <p className="hero-lede">Maxyron brings research, artificial intelligence, automation and knowledge architecture together to make complex problems clearer, decisions more defensible and systems more useful.</p>
        <div className="hero-actions"><a className="button primary" href="/services">Explore our services</a><a className="button secondary" href="/products">Explore our products</a></div>
      </div>
      <aside className="method-panel" aria-labelledby="method-panel-heading">
        <p className="eyebrow">THE MAXYRON METHOD</p>
        <h2 id="method-panel-heading">Clarity into capability.</h2>
        <ol className="method-list">
          <li><span>Understand</span><strong>Find the real structure.</strong></li>
          <li><span>Architect</span><strong>Connect knowledge to design.</strong></li>
          <li><span>Engineer</span><strong>Build and verify the solution.</strong></li>
          <li><span>Evolve</span><strong>Learn from the outcome.</strong></li>
        </ol>
        <a className="method-link" href="#approach">Explore our approach</a>
      </aside>
    </section>
    <section className="intro-band" aria-label="Our point of view"><div className="shell intro-inner"><span className="mini-label">OUR POINT OF VIEW</span><p>Intelligence creates value when it becomes a <strong>working system.</strong></p></div></section>
    <section id="expertise" className="section shell"><div className="section-heading"><div><p className="eyebrow muted">WHAT WE DO</p><h2>Bring us the complexity.</h2></div><p>Whether you need to investigate a problem, organize complex information or build a working solution, we combine research, systems design and practical engineering.</p></div>
      <div className="service-grid">{services.map(s=><article className="service" key={s.number}><div className="service-top"><span>{s.tag}</span></div><h3>{s.title}</h3><p>{s.detail}</p><div className="service-line"/></article>)}</div><p style={{marginTop:30}}><a className="text-link dark-link" href="/services">Explore all services and potential deliverables</a></p>
    </section>
    <section className="section shell" aria-label="MAPSA commercial programme"><p className="eyebrow muted">COMMERCIAL PROGRAMME</p><h2>AI products, services and business agents.</h2><p>Explore MAPSA, including enterprise capability development and proposed AI readiness assessments.</p><a className="button primary" href="/mapsa">Explore MAPSA</a></section>
    <section id="approach" className="dark-section"><div className="shell"><div className="section-heading dark-heading"><div><p className="eyebrow">OUR APPROACH</p><h2>Clarity first.<br/><em>Capability follows.</em></h2></div><p>Our work begins with the question, not the technology. We examine the evidence, define the requirements, develop an appropriate solution and test it against the intended outcome.</p></div>
      <div className="steps">{approach.map(a=><article key={a.step}><span className="step-number">{a.step}</span><h3>{a.name}</h3><p>{a.description}</p></article>)}</div></div></section>
    <section id="work" className="work-section" aria-labelledby="work-heading">
      <div className="shell">
        <div className="section-heading dark-heading"><div><p className="eyebrow">SELECTED SYSTEMS</p><h2 id="work-heading">The laboratory is open.</h2></div><p>Explore an existing demonstration and selected systems being developed or evaluated. Development is not the same as availability.</p></div>
        <article id="diagnostic" className="work-row" aria-labelledby="diagnostic-heading">
          <div className="work-category">AI · GOVERNANCE</div>
          <div><h3 id="diagnostic-heading">AI Verification Capacity Diagnostic</h3><p>Try our free 12-question assessment of six areas of organisational AI oversight. Receive indicative improvement priorities from your self-reported responses.</p><p className="work-caution">This is an indicative self-assessment, not an independent audit, certification or validated measure of organisational capability.</p><a className="button work-button" href="https://maxyron-ai-verification.vercel.app/" target="_blank" rel="noopener noreferrer">Try the AI Verification Diagnostic</a></div>
          <span className="work-status available">Interactive demonstration</span>
        </article>
        <article className="work-row"><div className="work-category">RESEARCH</div><div><h3>SEKA</h3><p>A research workflow and evidence-oriented scholarly system being evaluated for inclusion in the MAXYRON portfolio.</p></div><span className="work-status">Under development</span></article>
        <article className="work-row"><div className="work-category">KNOWLEDGE</div><div><h3>KEMAS</h3><p>A knowledge extraction and mastery system exploring how source material becomes structured understanding, with review before acceptance.</p></div><span className="work-status">Under development</span></article>
        <a className="work-more" href="/products">Explore the product portfolio</a>
      </div>
    </section>
    <section className="section shell knowledge-section" aria-labelledby="knowledge-heading">
      <div className="section-heading"><div><p className="eyebrow">KNOWLEDGE &amp; MASTERY</p><h2 id="knowledge-heading">Explore by field.<br/><em>Discover by connection.</em></h2></div><p>Knowledge informs what we build. Learning develops the capability to understand, apply and evaluate it.</p></div>
      <div className="knowledge-grid">
        <article><p className="eyebrow">RESEARCH</p><h3>Evidence into understanding.</h3><p>Explore MAXYRON’s research and knowledge directions, from AI and evidence to interdisciplinary inquiry.</p><a className="text-link" href="/research">Explore research</a><p><a className="text-link" href="/research/frameworks">Original frameworks &amp; models</a></p></article>
        <article><p className="eyebrow">LEARNING &amp; MASTERY</p><h3>Understanding into capability.</h3><p>Discover the learning and mastery portfolio, its disciplines, systems and approaches to applied understanding.</p><a className="text-link" href="/learning">Explore learning</a><p><a className="text-link" href="/learning#learning-platform-title">MAXYRON Learning pilot</a></p></article>
      </div>
      <div className="field-list" aria-label="Interdisciplinary knowledge fields">
        <article><h3>Artificial intelligence</h3><p>Applications, agents, automation and verification.</p><a className="text-link" href="/services#ai-engineering">Explore AI engineering</a></article>
        <article><h3>Research methods</h3><p>Evidence, study design and defensible inquiry.</p><a className="text-link" href="/research#research-fields">Explore research</a></article>
        <article><h3>Knowledge architecture</h3><p>Structured concepts, connected information and provenance.</p><a className="text-link" href="/research#research-fields">Explore knowledge systems</a></article>
        <article><h3>Mathematics &amp; physics</h3><p>Quantitative reasoning and problem-solving in the learning portfolio.</p><a className="text-link" href="/learning#learning-domains">Explore learning domains</a></article>
        <article><h3>Human understanding</h3><p>Psychology, philosophy, behaviour and practical reflection.</p><a className="text-link" href="/research#research-fields">Explore human inquiry</a></article>
        <article><h3>Scripture &amp; meaning</h3><p>Source-conscious spiritual inquiry, memory and reflection.</p><a className="text-link" href="/spiritual-consciousness">Explore Spiritual Consciousness</a></article>
      </div>
    </section>
    <section className="publishing-section" aria-labelledby="publishing-heading">
      <div className="shell">
        <div className="section-heading"><div><p className="eyebrow">KNOWLEDGE TO APPLICATION</p><h2 id="publishing-heading">One source of thought.<br/><em>Many forms of value.</em></h2></div><p>Our editorial approach is to preserve the source, examine the reasoning and develop useful applications without losing provenance. This is a guiding framework, not a claim of an automated publishing platform.</p></div>
        <ol className="publishing-steps">
          <li><h3>Capture</h3><p>Record the question, source and original context.</p></li>
          <li><h3>Review</h3><p>Check evidence, reasoning, limitations and permissions.</p></li>
          <li><h3>Publish</h3><p>Share appropriate, reviewed knowledge with clear provenance.</p></li>
          <li><h3>Transform</h3><p>Explore suitable applications in research, products, services or learning.</p></li>
        </ol>
        <a className="text-link" href="/research#publication-principles">Explore our publication principles</a>
      </div>
    </section>
    <section id="about" className="section shell about"><div><p className="eyebrow muted">WHO WE ARE</p><h2>Complexity, made<br/><em>constructive.</em></h2></div><div><p className="about-lede">Maxyron brings research, systems thinking and engineering together to address problems that require both careful analysis and practical implementation.</p><p>Our work spans applied research, AI development, workflow automation and knowledge architecture. We focus on solutions that can be understood, evaluated and maintained—not complexity for its own sake.</p><a className="text-link dark-link" href="mailto:hello@maxyron.com?subject=MAXYRON%20enquiry">Work with us</a></div></section>
    <section id="contact" className="contact-section"><div className="shell contact-inner"><div><p className="eyebrow">LET’S CONNECT</p><h2>What difficult thing are you trying to make clear?</h2><p>Share the problem, project or decision you are working through. Tell us what you need, what you have tried and what a useful outcome would look like.</p></div><a className="button light" href="mailto:hello@maxyron.com?subject=MAXYRON%20enquiry">Discuss your project</a></div></section>
    <footer className="footer"><div className="shell footer-top"><div><div className="wordmark"><span className="mark">M<span>.</span></span><span>MAXYRON</span></div><p>Engineering Intelligent Systems.</p></div><div className="footer-links"><a href="/services">Services</a><a href="/products">Products</a><a href="/mapsa">MAPSA</a><a href="#expertise">Expertise</a><a href="#approach">Approach</a><a href="#work">Current work</a><a href="/learning">Learning</a><a href="/research">Research</a><a href="#about">About</a><a href="/infrastructure" aria-label="Infrastructure — private owner access">Infrastructure (private)</a><a href="mailto:hello@maxyron.com?subject=MAXYRON%20enquiry">Contact</a></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} MAXYRON. All rights reserved.</span><span>THINK CLEARLY. BUILD BOLDLY.</span></div></footer>
  </main>;
}
