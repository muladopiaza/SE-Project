import { ATTACHMENT_SLOTS } from '../data/attachmentSlots';
import { PARTS_BY_ID } from '../data/partsCatalog';

/**
 * Checks whether a selected part can be attached or swapped onto the current build.
 * Satisfies FR-07, FR-08, FR-09, AC-03, AC-04, AC-05, and NFR-03.
 *
 * @param {Object} equippedParts - Map of { [slotId]: partId | null }
 * @param {Object} part - Part object from PARTS_CATALOG
 * @returns {{ valid: boolean, targetSlotId: string|null, isReplacement: boolean, reason: string }}
 */
export function validatePartAttachment(equippedParts, part) {
  if (!part || !part.targetSlot) {
    return {
      valid: false,
      targetSlotId: null,
      isReplacement: false,
      reason: 'Invalid part selected. Choose a part from the library.',
    };
  }

  const slot = ATTACHMENT_SLOTS[part.targetSlot];

  // AC-04 / FR-08: Target attachment point does not exist on the base humanoid
  if (!slot) {
    return {
      valid: false,
      targetSlotId: null,
      isReplacement: false,
      reason: `${part.name} cannot attach because this humanoid chassis has no "${part.targetSlot}" mount. Select a humanoid-compatible part instead.`,
    };
  }

  // Category mismatch check on the slot
  if (!slot.allowedCategories.includes(part.category)) {
    return {
      valid: false,
      targetSlotId: slot.id,
      isReplacement: false,
      reason: `${part.name} (${part.category}) does not fit the ${slot.label}. Allowed types: ${slot.allowedCategories.join(', ')}.`,
    };
  }

  const existingPartId = equippedParts[slot.id] || null;

  // Selecting the exact same part already mounted
  if (existingPartId === part.id) {
    return {
      valid: false,
      targetSlotId: slot.id,
      isReplacement: false,
      reason: `${part.name} is already attached to the ${slot.label}.`,
    };
  }

  const isReplacement = Boolean(existingPartId);
  const existingPart = isReplacement ? PARTS_BY_ID[existingPartId] : null;

  return {
    valid: true,
    targetSlotId: slot.id,
    isReplacement,
    reason: isReplacement
      ? `Replaced ${existingPart?.name || 'previous part'} with ${part.name} on ${slot.label}.`
      : `Attached ${part.name} to ${slot.label}.`,
  };
}

/**
 * Verifies that all required parts/slots are filled before a challenge starts.
 * Satisfies FR-19, AC-10, and NFR-03.
 *
 * @param {Object} equippedParts - Map of { [slotId]: partId | null }
 * @param {Object} challenge - Challenge object from CHALLENGES
 * @returns {{ ready: boolean, missing: Array<{ slotId: string, message: string }> }}
 */
export function validateChallengeReadiness(equippedParts, challenge) {
  if (!challenge || !Array.isArray(challenge.requiredSlots)) {
    return { ready: true, missing: [] };
  }

  const missing = [];

  for (const req of challenge.requiredSlots) {
    const equippedId = equippedParts[req.slotId];
    if (!equippedId || !PARTS_BY_ID[equippedId]) {
      missing.push({
        slotId: req.slotId,
        message: req.missingMessage,
      });
    }
  }

  return {
    ready: missing.length === 0,
    missing,
  };
}