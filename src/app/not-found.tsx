'use client';

import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div style={{
      minHeight: '70vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      textAlign: 'center',
    }}>
      <div style={{
        maxWidth: 520,
        background: '#ffffff',
        borderRadius: 24,
        padding: '40px 32px',
        boxShadow: '0 12px 36px rgba(46, 125, 50, 0.1)',
        border: '2px solid #e8f5e9',
      }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🌿🌸🐞</div>
        
        <h1 style={{
          fontSize: 26,
          fontWeight: 800,
          color: '#1b5e20',
          marginBottom: 12,
        }}>
          Oops! This garden path wandered away!
        </h1>
        
        <p style={{
          fontSize: 16,
          color: '#4a6b57',
          lineHeight: 1.6,
          marginBottom: 8,
        }}>
          We couldn&apos;t find this page in the garden. Don&apos;t worry, your plants and stars are all safe!
        </p>
        
        <p style={{
          fontSize: 14,
          color: '#718096',
          marginBottom: 28,
        }}>
          Use the buttons below to get back to your learning adventure!
        </p>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => window.history.back()}
            style={{
              padding: '12px 20px',
              borderRadius: 14,
              border: '2px solid #81c784',
              background: '#ffffff',
              color: '#2e7d32',
              fontWeight: 700,
              fontSize: 15,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              minHeight: 44,
            }}
          >
            <ArrowLeft size={18} /> Go Back
          </button>
          
          <Link
            href="/"
            style={{
              padding: '12px 24px',
              borderRadius: 14,
              border: 'none',
              background: 'linear-gradient(135deg, #43a047, #2e7d32)',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: 15,
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 4px 12px rgba(46, 125, 50, 0.25)',
              minHeight: 44,
            }}
          >
            <Home size={18} /> Back to Garden Home 🏡
          </Link>
        </div>
      </div>
    </div>
  );
}
