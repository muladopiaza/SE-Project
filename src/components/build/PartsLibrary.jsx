import React, { useState } from 'react';
import { PART_CATEGORIES, PARTS_CATALOG } from '../../data/partsCatalog';
import { PartCard } from './PartCard';

export function PartsLibrary({ equippedParts, onEquipPart }) {
  const [selectedCategory, setSelectedCategory] = useState('joints');

  const equippedIds = new Set(Object.values(equippedParts).filter(Boolean));
  const filteredParts = PARTS_CATALOG.filter(
    (part) => part.category === selectedCategory
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* 5 Category Tabs (FR-03) */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {PART_CATEGORIES.map((cat) => {
          const active = cat.id === selectedCategory;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              style={{
                padding: '6px 12px',
                borderRadius: '6px',
                border: active ? '1px solid #38bdf8' : '1px solid #334155',
                background: active ? '#0284c7' : '#0f172a',
                color: '#f8fafc',
                fontSize: '0.85rem',
                fontWeight: active ? 600 : 400,
                cursor: 'pointer',
              }}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Filtered Parts List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {filteredParts.map((part) => (
          <PartCard
            key={part.id}
            part={part}
            isEquipped={equippedIds.has(part.id)}
            onSelect={onEquipPart}
          />
        ))}
      </div>
    </div>
  );
}