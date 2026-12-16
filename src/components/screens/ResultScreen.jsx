import React from 'react';
import { useGameStore } from '../../state/useGameStore';

export function ResultScreen() {
  const { lastResult, activeChallenge, goToScreen } = useGameStore();

  if (!lastResult) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <p>No attempt result recorded yet.</p>
        <button onClick={() => goToScreen('build')}>Return to Build</button>
      </div>
    );
  }

  const { passed, reasons, remainingBattery, score, stars } = lastResult;

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '580px',
          background: '#0f172a',
          border: passed ? '2px solid #22c55e' : '2px solid #ef4444',
          borderRadius: '14px',
          padding: '28px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
              {activeChallenge.title}
            </span>
            <h2
              style={{
                margin: '4px 0 0 0',
                fontSize: '1.8rem',
                color: passed ? '#4ade80' : '#f87171',
              }}
            >
              {passed ? 'Challenge Succeeded!' : 'Challenge Failed'}
            </h2>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '1.4rem', color: '#facc15' }}>
              {'★'.repeat(stars)}
              {'☆'.repeat(3 - stars)}
            </div>
            <span style={{ fontSize: '0.85rem', color: '#cbd5e1' }}>
              Score: {score} / 100
            </span>
          </div>
        </div>

        {/* Attribute-tied reasons (FR-21, AC-12) */}
        <div
          style={{
            background: '#020617',
            padding: '14px 16px',
            borderRadius: '10px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <strong style={{ fontSize: '0.9rem', color: '#f8fafc' }}>
            Engineering Analysis:
          </strong>
          <ul style={{ margin: 0, paddingLeft: '20px', color: '#cbd5e1', lineHeight: 1.5 }}>
            {reasons.map((reason, idx) => (
              <li key={idx}>{reason}</li>
            ))}
          </ul>
          <div style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: '4px' }}>
            Remaining Battery: {remainingBattery} Wh
          </div>
        </div>

        {/* Return to Build with build intact (FR-22, AC-13) */}
        <button
          onClick={() => goToScreen('build')}
          style={{
            padding: '12px 20px',
            borderRadius: '8px',
            border: 'none',
            background: '#2563eb',
            color: '#ffffff',
            fontSize: '1rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Edit Build & Try Again
        </button>
      </div>
    </div>
  );
}