import React from 'react';

export function PartCard({ part, isEquipped, onSelect }) {
  return (
    <div
      style={{
        background: isEquipped ? '#1e293b' : '#0f172a',
        border: isEquipped ? '1px solid #38bdf8' : '1px solid #334155',
        borderRadius: '10px',
        padding: '12px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong style={{ color: '#f8fafc', fontSize: '0.95rem' }}>{part.name}</strong>
        {isEquipped && (
          <span
            style={{
              fontSize: '0.72rem',
              background: '#0284c7',
              color: '#fff',
              padding: '2px 8px',
              borderRadius: '999px',
            }}
          >
            Equipped
          </span>
        )}
      </div>

      {/* Attributes required by FR-04 & AC-02 */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '6px',
          fontSize: '0.8rem',
          color: '#cbd5e1',
          background: '#020617',
          padding: '6px 8px',
          borderRadius: '6px',
        }}
      >
        <span>Weight: {part.weight} kg</span>
        <span>Strength: {part.strength} kg</span>
        <span>Cost: {part.cost}</span>
        {part.batteryCapacity > 0 && (
          <span style={{ gridColumn: '1 / -1', color: '#a3e635' }}>
            Battery: +{part.batteryCapacity} Wh
          </span>
        )}
      </div>

      {/* Short biological note (FR-05) */}
      {part.bioNote && (
        <p style={{ margin: 0, fontSize: '0.78rem', color: '#94a3b8', lineHeight: 1.35 }}>
          {part.bioNote}
        </p>
      )}

      <button
        onClick={() => onSelect(part.id)}
        disabled={isEquipped}
        style={{
          marginTop: '4px',
          padding: '8px 12px',
          borderRadius: '6px',
          border: 'none',
          background: isEquipped ? '#334155' : '#2563eb',
          color: isEquipped ? '#94a3b8' : '#ffffff',
          fontWeight: 600,
          cursor: isEquipped ? 'default' : 'pointer',
        }}
      >
        {isEquipped ? 'Attached' : 'Attach / Swap'}
      </button>
    </div>
  );
}