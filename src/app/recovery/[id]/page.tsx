'use client';

import { useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { Shell } from '@/components/shell';
import { Wrench } from 'lucide-react';

export default function RecoveryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();

  useEffect(() => {
    router.replace(`/roadmap/${id}`);
  }, [id, router]);

  return (
    <Shell>
      <div style={{ padding: 48, textAlign: 'center' }}>
        <Wrench className="animate-bounce" size={32} style={{ margin: '0 auto 12px', color: '#0284c7' }} />
        <h2 style={{ font: '700 20px Manrope', color: '#0f172a' }}>
          Welcome to Fix-it Corner! 🛠️
        </h2>
        <p className="subtle" style={{ marginTop: 8 }}>
          Opening your friendly 3-day practice plan with lessons and games...
        </p>
      </div>
    </Shell>
  );
}
