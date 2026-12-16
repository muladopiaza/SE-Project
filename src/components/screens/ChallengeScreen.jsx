import React from 'react';
import { useGameStore } from '../../state/useGameStore';
import { RobotCanvas } from '../../scene/RobotCanvas';
import { FeedbackBanner } from '../common/FeedbackBanner';

export function ChallengeScreen() {
  const {
    activeChallenge,
    equippedParts,
    stats,
    isRunningChallenge,
    lastResult,
    feedback,
    startChallengeAttempt,
    completeChallengeAttempt,
    goToScreen,
  } = useGameStore();

  return (
    <div style={{ padding: '16px 24px', maxWidth: '1200px', margin: '0 auto' }}>
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '14px',
        }}
      >
        <div>
          <span style={{ fontSize: '0.8rem', color: '#38bdf8', fontWeight: 700 }}>
            ENGINEERING CHALLENGE
          </span>
          <h2 style={{ margin: '2px 0 0 0', color: '#f8fafc' }}>
            {activeChallenge.title}
          </h2>
        </div>

        {!isRunningChallenge && (
          <button
            onClick={() => goToScreen('build')}
            style={{
              padding: '8px 14px',
              borderRadius: '8px',
              border: '1px solid #334155',
              background: '#0f172a',
              color: '#cbd5e1',
              cursor: 'pointer',
            }}
          >
            ← Back to Build
          </button>
        )}
      </header>

      <FeedbackBanner
        feedback={feedback}
        onDismiss={() => useGameStore.setState({ feedback: null })}
      />

      {/* Briefing Card (FR-16, FR-17, AC-09) */}
      <div
        style={{
          background: '#0f172a',
          border: '1px solid #334155',
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '20px',
        }}
      >
        <div style={{ flex: 1 }}>
          <p style={{ margin: '0 0 8px 0', color: '#e2e8f0', lineHeight: 1.5 }}>
            <strong>Objective:</strong> {activeChallenge.objective}
          </p>
          <div style={{ display: 'flex', gap: '16px', fontSize: '0.85rem', color: '#94a3b8' }}>
            <span>Your Weight: {stats.totalWeight} kg</span>
            <span>Your Strength: {stats.totalStrength} kg</span>
            <span>Your Battery: {stats.batteryCapacity} Wh</span>
          </div>
        </div>

        {!isRunningChallenge ? (
          <button
            onClick={startChallengeAttempt}
            style={{
              padding: '12px 28px',
              borderRadius: '8px',
              border: 'none',
              background: '#16a34a',
              color: '#ffffff',
              fontSize: '1rem',
              fontWeight: 700,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            Start Attempt
          </button>
        ) : (
          <span
            style={{
              padding: '10px 18px',
              borderRadius: '8px',
              background: '#1e293b',
              color: '#38bdf8',
              fontWeight: 600,
            }}
          >
            Running Test...
          </span>
        )}
      </div>

      {/* 3D Runway Viewport (FR-18, AC-11) */}
      <div style={{ height: '62vh' }}>
        <RobotCanvas
          mode="challenge"
          equippedParts={equippedParts}
          isRunning={isRunningChallenge}
          animationKey={lastResult?.animationKey || 'success'}
          onChallengeComplete={completeChallengeAttempt}
        />
      </div>
    </div>
  );
}