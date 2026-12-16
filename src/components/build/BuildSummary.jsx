import React from 'react';
import { ATTACHMENT_SLOTS } from '../../data/attachmentSlots';
import { PARTS_BY_ID } from '../../data/partsCatalog';

export function BuildSummary({
  stats,
  equippedParts,
  onRemovePart,
  onResetRobot,
  onOpenChallenge,
}) {
  return (
    <div
      style={{
        background: '#0f172a',
        border: '1px solid #334155',
        borderRadius: '12px',
        padding: '14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
      }}
    >
      <h3 style={{ margin: 0, fontSize: '1rem', color: '#f8fafc' }}>Build Summary</h3>

      {/* Live Totals (FR-15, AC-08) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '8px',
          background: '#020617',
          padding: '10px',
          borderRadius: '8px',
          fontSize: '0.85rem',
        }}
      >
        <div>
          <span style={{ color: '#94a3b8' }}>Total Weight:</span>{' '}
          <strong style={{ color: '#f8fafc' }}>{stats.totalWeight} kg</strong>
        </div>
        <div>
          <span style={{ color: '#94a3b8' }}>Total Cost:</span>{' '}
          <strong style={{ color: '#f8fafc' }}>{stats.totalCost}</strong>
        </div>
        <div>
          <span style={{ color: '#94a3b8' }}>Battery:</span>{' '}
          <strong style={{ color: '#a3e635' }}>{stats.batteryCapacity} Wh</strong>
        </div>
        <div>
          <span style={{ color: '#94a3b8' }}>Lift Strength:</span>{' '}
          <strong style={{ color: '#38bdf8' }}>{stats.totalStrength} kg</strong>
        </div>
      </div>

      {/* Equipped Slots List with Remove buttons (FR-10) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600 }}>
          Attached Components
        </span>
        {Object.entries(ATTACHMENT_SLOTS).map(([slotId, slot]) => {
          const partId = equippedParts[slotId];
          const part = partId ? PARTS_BY_ID[partId] : null;

          return (
            <div
              key={slotId}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '0.82rem',
                padding: '6px 8px',
                background: '#1e293b',
                borderRadius: '6px',
              }}
            >
              <span>
                <strong style={{ color: '#cbd5e1' }}>{slot.label}:</strong>{' '}
                <span style={{ color: part ? '#f8fafc' : '#64748b' }}>
                  {part ? part.name : 'Empty'}
                </span>
              </span>
              {part && (
                <button
                  onClick={() => onRemovePart(slotId)}
                  style={{
                    background: 'transparent',
                    border: '1px solid #475569',
                    color: '#fca5a5',
                    borderRadius: '4px',
                    padding: '2px 6px',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                  }}
                >
                  Remove
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Reset & Proceed Controls (FR-11, AC-06, AC-09) */}
      <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
        <button
          onClick={onResetRobot}
          style={{
            flex: 1,
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid #475569',
            background: '#1e293b',
            color: '#e2e8f0',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Reset Robot
        </button>
        <button
          onClick={onOpenChallenge}
          style={{
            flex: 2,
            padding: '10px',
            borderRadius: '8px',
            border: 'none',
            background: '#16a34a',
            color: '#ffffff',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Go to Challenge →
        </button>
      </div>
    </div>
  );
}