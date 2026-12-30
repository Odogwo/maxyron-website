import Link from 'next/link';
import type { Metadata } from 'next';
import BibleBookExplorer from './book-explorer';

export const metadata: Metadata = {
  title: 'Bible Knowledge | Spiritual Consciousness | MAXYRON',
  description: 'A governed Bible learning experience with source-preserving study and memory systems.',
  robots: { index: false, follow: false },
};

const areas = [
  ['66-Book Explorer', 'Book-first Scripture navigation and stable Bible coordinates.'],
  ['Scripture Study', 'Source text, observation, interpretation and application kept distinct.'],
  ['Bible Memory', 'Preserved book identities, positions, numeric cues and mnemonic scenes.'],
  ['Bible Tags & Semantic Knowledge', 'Existing BT and BC/BP/BM/BS identifiers remain authoritative.'],
  ['Sabbath School', 'Year, quarter, lesson and role remain distinct learning identities.'],
  ['Practice & Assessment', 'Planned forward and reverse recall, delayed retrieval and transfer.'],
];

export default function BiblePage() {
  return <main className="editorial-page spiritual-editorial bible-experience" style={{maxWidth:1100,margin:'0 auto',padding:'3rem 1.5rem',lineHeight:1.65}}>
    <Link href="/spiritual-consciousness" style={{ color: '#0a6d63' }}>← Spiritual Consciousness</Link>
    <div className="bible-intro"><p style={{ marginTop: 0, letterSpacing: '.12em', fontWeight: 700, color: '#28796f' }}>DEDICATED EXPERIENCE / IN DEVELOPMENT</p>
    <h1 style={{ fontSize: 'clamp(40px, 7vw, 76px)', margin: '12px 0' }}>Bible Knowledge</h1>
    <p style={{ maxWidth: 760, fontSize: 19, lineHeight: 1.8 }}>A structured environment for Scripture study, Bible Knowledge Architecture, memory systems and learning. Original source identities and interpretation boundaries are preserved.</p>
    <p style={{ color: '#526e68' }}>The book identity explorer is a prototype; other learning functions are planned; the historical corpus is not being publicly exposed or silently migrated.</p></div>
    <section aria-label="Bible Knowledge areas" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 18, marginTop: 40 }}>
      {areas.map(([title, detail]) => <article key={title} style={{ border: '1px solid #cddbd2', borderRadius: 12, padding: 25, background: 'white' }}>
        <h2 style={{ fontSize: 22, marginTop: 0 }}>{title}</h2><p style={{ lineHeight: 1.7 }}>{detail}</p>
        <span style={{ color: '#667875', fontSize: 13 }}>{title === "66-Book Explorer" ? "Available prototype" : "Not available online yet"}</span>{title === "66-Book Explorer" && <p><a href="#book-explorer">Open book explorer →</a></p>}
      </article>)}
    </section>
    <div id="book-explorer"><BibleBookExplorer /></div>
    <aside style={{marginTop:38,padding:24,background:"#fff1d9",borderLeft:"4px solid #ffb643"}}><h2>Source integration status</h2><p>Book coordinates are preserved from the November 2026 reviewed registry. Current source integration and content publication require separate approval. No private source records are loaded.</p></aside>
    <p><Link href="/spiritual-consciousness">Return to Spiritual Consciousness</Link></p>
  </main>;
}
