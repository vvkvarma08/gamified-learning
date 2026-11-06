import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink, Shield, BookOpen } from 'lucide-react';
import { Shell } from '@/components/shell';
import { getBook } from '@/lib/library-data';

export default async function BookReaderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const book = getBook(id);

  if (!book) {
    notFound();
  }

  return (
    <Shell>
      <div style={{ marginBottom: 16 }}>
        <Link
          href="/library"
          className="subtle"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13 }}
        >
          <ArrowLeft size={14} /> Back to library
        </Link>
      </div>

      <div
        className="card"
        style={{
          maxWidth: 640,
          margin: '30px auto',
          padding: 36,
          borderRadius: 24,
          textAlign: 'center',
          border: '2px solid #bbf7d0',
          background: 'linear-gradient(180deg, #ffffff 0%, #f0fdf4 100%)',
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            background: book.color,
            borderRadius: 24,
            display: 'grid',
            placeItems: 'center',
            fontSize: 40,
            margin: '0 auto 18px',
          }}
        >
          {book.emoji}
        </div>

        <div
          style={{
            display: 'inline-block',
            padding: '4px 12px',
            borderRadius: 20,
            background: '#dcfce7',
            color: '#166534',
            fontSize: 12,
            fontWeight: 800,
            textTransform: 'uppercase',
            marginBottom: 10,
          }}
        >
          {book.subject} · {book.type}
        </div>

        <h1 style={{ font: '800 22px Manrope', color: '#0f172a', margin: '0 0 8px 0', lineHeight: 1.3 }}>
          {book.title}
        </h1>

        <div style={{ fontSize: 14, fontWeight: 700, color: '#16a34a', marginBottom: 14 }}>
          Source: {book.source}
        </div>

        <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.6, margin: '0 0 24px 0' }}>
          {book.description}
        </p>

        {/* Action Button */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <a
            href={book.url}
            target="_blank"
            rel="noopener noreferrer"
            className="button"
            style={{
              minHeight: 48,
              padding: '12px 28px',
              borderRadius: 14,
              background: '#16a34a',
              borderColor: '#16a34a',
              fontSize: 15,
              fontWeight: 800,
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 4px 16px rgba(22, 163, 74, 0.25)',
            }}
          >
            <BookOpen size={16} />
            <span>Open Book on Official Website</span>
            <ExternalLink size={15} />
          </a>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#64748b' }}>
            <Shield size={14} color="#16a34a" />
            <span>Opens official verified external website in a new tab</span>
          </div>
        </div>
      </div>
    </Shell>
  );
}
