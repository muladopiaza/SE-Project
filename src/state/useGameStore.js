import { create } from 'zustand';
import { DEFAULT_CHALLENGE } from '../data/challenges';
import { PARTS_BY_ID } from '../data/partsCatalog';
import { validatePartAttachment, validateChallengeReadiness } from '../engine/buildValidator';
import { calculateBuildStats } from '../engine/statsCalculator';
import { evaluateChallenge } from '../engine/challengeEvaluator';

const INITIAL_SLOTS = {
  rightWrist: null,
  torsoCore: null,
  headSensor: null,
  batteryBay: null,
};

export const useGameStore = create((set, get) => ({
  // Navigation screens: 'start' | 'build' | 'challenge' | 'result' (FR-01, FR-16, FR-20, FR-22)
  screen: 'start',

  // Current robot configuration (preserved across attempts per FR-22 & NFR-10)
  equippedParts: { ...INITIAL_SLOTS },
  stats: calculateBuildStats(INITIAL_SLOTS),

  // User feedback banner state (FR-08, NFR-03)
  feedback: null, // { type: 'success' | 'error' | 'info', message: string }

  // Active challenge & simulation run state
  activeChallenge: DEFAULT_CHALLENGE,
  isRunningChallenge: false,
  lastResult: null,

  // --- NAVIGATION ACTIONS ---

  goToScreen: (screen) => set({ screen, feedback: null }),

  // --- BUILD ACTIONS ---

  equipPart: (partId) => {
    const part = PARTS_BY_ID[partId];
    const { equippedParts } = get();
    const check = validatePartAttachment(equippedParts, part);

    // NFR-10 & FR-08: Reject invalid/incompatible parts without altering current build
    if (!check.valid) {
      set({
        feedback: { type: 'error', message: check.reason },
      });
      return false;
    }

    const updatedParts = {
      ...equippedParts,
      [check.targetSlotId]: part.id,
    };

    set({
      equippedParts: updatedParts,
      stats: calculateBuildStats(updatedParts),
      feedback: { type: 'success', message: check.reason },
    });
    return true;
  },

  removePart: (slotId) => {
    const { equippedParts } = get();
    if (!equippedParts[slotId]) return;

    const updatedParts = {
      ...equippedParts,
      [slotId]: null,
    };

    set({
      equippedParts: updatedParts,
      stats: calculateBuildStats(updatedParts),
      feedback: { type: 'info', message: 'Part removed from slot.' },
    });
  },

  resetRobot: () => {
    const freshSlots = { ...INITIAL_SLOTS };
    set({
      equippedParts: freshSlots,
      stats: calculateBuildStats(freshSlots),
      feedback: { type: 'info', message: 'Robot reset to base humanoid chassis.' },
    });
  },

  // --- CHALLENGE ACTIONS ---

  openChallengeBriefing: () => {
    set({
      screen: 'challenge',
      isRunningChallenge: false,
      feedback: null,
    });
  },

  startChallengeAttempt: () => {
    const { equippedParts, stats, activeChallenge } = get();

    // FR-19 / AC-10: Block run and name missing part if required slots are empty
    const readiness = validateChallengeReadiness(equippedParts, activeChallenge);
    if (!readiness.ready) {
      set({
        feedback: {
          type: 'error',
          message: readiness.missing[0].message,
        },
      });
      return false;
    }

    // Pre-calculate outcome so the 3D stage knows which animation sequence to play (FR-18)
    const outcome = evaluateChallenge(stats, equippedParts, activeChallenge);

    set({
      isRunningChallenge: true,
      lastResult: outcome,
      feedback: null,
    });
    return true;
  },

  completeChallengeAttempt: () => {
    set({
      isRunningChallenge: false,
      screen: 'result',
    });
  },
}));