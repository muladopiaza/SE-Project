import React from 'react';
import { useGameStore } from '../../state/useGameStore';

export function StartScreen() {
  const goToScreen = useGameStore((state) => state.goToScreen);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '24px',
        gap: '20px',
      }}
    >
      <span
        style={{
          fontSize: '0.8rem',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: '#38bdf8',
          fontWeight: 700,
        }}
      >
        LearnOBots Engineering Lab
      </span>

      <h1 style={{ margin: 0, fontSize: '2.75rem', color: '#f8fafc' }}>
        Bionic Runway
      </h1>

      <p style={{ margin: 0, maxWidth: '520px', color: '#94a3b8', lineHeight: 1.6 }}>
        Assemble a humanoid robot from bio-inspired joints, motors, sensors, and power cells, then test your design on the engineering runway.
      </p>

      <button
        onClick={() => goToScreen('build')}
        style={{
          marginTop: '8px',
          padding: '14px 36px',
          fontSize: '1.1rem',
          fontWeight: 700,
          borderRadius: '10px',
          border: 'none',
          background: '#2563eb',
          color: '#ffffff',
          cursor: 'pointer',
        }}
      >
        Build Robot
      </button>
    </div>
  );
}