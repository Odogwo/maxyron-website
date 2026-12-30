import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { bibleBooks } from '../../../../../lib/spiritual-consciousness/bible-book-registry';

export const metadata: Metadata = { title: 'Bible Book Identity | MAXYRON', robots: { index: false, follow: false } };
export const dynamicParams = false;
export function generateStaticParams() { return bibleBooks.map(book => ({ id: book.id })); }

export default async function BookPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const book = bibleBooks.find(item => item.id === id);
  if (!book) notFound();
  const index = bibleBooks.indexOf(book);
  const previous = bibleBooks[index - 1];
  const next = bibleBooks[index + 1];
  return <main className="editorial-page spiritual-editorial" style={{maxWidth:960,margin:'0 auto',padding:'3rem 1.5rem',lineHeight:1.65}}>
    <nav aria-label="Breadcrumb"><Link href="/">MAXYRON</Link> / <Link href="/spiritual-consciousness">Spiritual Consciousness</Link> / <Link href="/spiritual-consciousness/bible#book-explorer">Bible explorer</Link></nav>
    <header style={{margin:'3rem 0'}}><p>BOOK IDENTITY / AVAILABLE PROTOTYPE</p><h1>{book.name}</h1><p>{book.testament} · BKA {book.id}-000-000</p></header>
    <section><h2>Knowledge and study</h2><p>Only the reviewed book identity is available here. Scripture text, study notes, memory cues and semantic relationships are not published through this page. Their availability requires source verification and publication approval.</p></section>
    <nav aria-label="Adjacent Bible books" style={{display:'flex',flexWrap:'wrap',gap:'1.5rem',marginTop:'2rem'}}>{previous && <Link href={'/spiritual-consciousness/bible/books/' + previous.id}>← {previous.name}</Link>}{next && <Link href={'/spiritual-consciousness/bible/books/' + next.id}>{next.name} →</Link>}</nav>
    <p><Link href="/spiritual-consciousness/bible#book-explorer">Return to all 66 books</Link></p>
  </main>;
}
