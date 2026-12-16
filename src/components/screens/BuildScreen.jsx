import React from 'react';
import { useGameStore } from '../../state/useGameStore';
import { RobotCanvas } from '../../scene/RobotCanvas';
import { PartsLibrary } from '../build/PartsLibrary';
import { BuildSummary } from '../build/BuildSummary';
import { FeedbackBanner } from '../common/FeedbackBanner';

export function BuildScreen() {
  const {
    equippedParts,
    stats,
    feedback,
    equipPart,
    removePart,
    resetRobot,
    openChallengeBriefing,
    goToScreen,
  } = useGameStore();

  return (
    <div style={{ padding: '16px 24px', maxWidth: '1400px', margin: '0 auto' }}>
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '14px',
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: '1.35rem', color: '#f8fafc' }}>
            Bionic Assembly Bay
          </h2>
          <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
            Drag to rotate • Scroll to zoom • Select parts to equip
          </span>
        </div>

        <button
          onClick={() => goToScreen('start')}
          style={{
            padding: '8px 14px',
            borderRadius: '8px',
            border: '1px solid #334155',
            background: '#0f172a',
            color: '#cbd5e1',
            cursor: 'pointer',
          }}
        >
          ← Main Screen
        </button>
      </header>

      <FeedbackBanner
        feedback={feedback}
        onDismiss={() => useGameStore.setState({ feedback: null })}
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '320px 1fr 310px',
          gap: '16px',
          alignItems: 'start',
        }}
      >
        {/* Left: Parts Library (FR-03, FR-04, FR-05) */}
        <section
          style={{
            background: '#0f172a',
            border: '1px solid #334155',
            borderRadius: '12px',
            padding: '14px',
            maxHeight: '78vh',
            overflowY: 'auto',
          }}
        >
          <h3 style={{ margin: '0 0 12px 0', fontSize: '1rem', color: '#f8fafc' }}>
            Parts Library
          </h3>
          <PartsLibrary equippedParts={equippedParts} onEquipPart={equipPart} />
        </section>

        {/* Center: Interactive 3D Humanoid View (FR-02, FR-12, FR-13) */}
        <section style={{ height: '78vh' }}>
          <RobotCanvas mode="build" equippedParts={equippedParts} />
        </section>

        {/* Right: Live Stats & Controls (FR-10, FR-11, FR-15) */}
        <aside>
          <BuildSummary
            stats={stats}
            equippedParts={equippedParts}
            onRemovePart={removePart}
            onResetRobot={resetRobot}
            onOpenChallenge={openChallengeBriefing}
          />
        </aside>
      </div>
    </div>
  );
}