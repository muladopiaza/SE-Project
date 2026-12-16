import { PARTS_BY_ID } from '../data/partsCatalog';

// Base humanoid chassis values before any custom parts are attached (FR-02)
export const BASE_HUMANOID_STATS = {
  baseWeight: 5.0,       // kg
  baseStrength: 5,       // kg baseline structural strength
  baseCost: 0,
  baseBatteryCapacity: 0,
};

/**
 * Calculates live build totals from currently equipped parts.
 * Satisfies FR-15 and AC-08.
 *
 * @param {Object} equippedParts - Map of { [slotId]: partId | null }
 * @returns {{
 *   totalWeight: number,
 *   totalCost: number,
 *   batteryCapacity: number,
 *   totalStrength: number,
 *   gripperStrength: number,
 *   equippedCount: number
 * }}
 */
export function calculateBuildStats(equippedParts) {
  let partsWeight = 0;
  let totalCost = BASE_HUMANOID_STATS.baseCost;
  let batteryCapacity = BASE_HUMANOID_STATS.baseBatteryCapacity;
  let partsStrength = 0;
  let gripperStrength = 0;
  let equippedCount = 0;

  for (const [slotId, partId] of Object.entries(equippedParts || {})) {
    if (!partId) continue;

    const part = PARTS_BY_ID[partId];
    if (!part) continue;

    equippedCount += 1;
    partsWeight += part.weight || 0;
    totalCost += part.cost || 0;
    batteryCapacity += part.batteryCapacity || 0;
    partsStrength += part.strength || 0;

    if (slotId === 'rightWrist') {
      gripperStrength = part.strength || 0;
    }
  }

  return {
    // Round to 1 decimal place to avoid floating-point artifacts (e.g., 1.8 + 1.5 = 3.3000000000000003)
    totalWeight: Math.round((BASE_HUMANOID_STATS.baseWeight + partsWeight) * 10) / 10,
    totalCost,
    batteryCapacity,
    totalStrength: BASE_HUMANOID_STATS.baseStrength + partsStrength,
    gripperStrength,
    equippedCount,
  };
}