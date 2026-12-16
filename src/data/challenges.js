export const CHALLENGES = [
  {
    id: 'challenge-cargo-lift',
    title: 'Supply Crate Lift & Carry',
    objective:
      'Equip your humanoid robot to grip, lift, and transport a 25 kg supply crate across the test runway without draining its power cell.',
    durationSeconds: 12, // Must complete within 30 seconds per AC-11
    targetPayloadWeight: 25, // kg

    // Pre-run validation rules (AC-10, FR-19)
    requiredSlots: [
      {
        slotId: 'batteryBay',
        missingMessage:
          'No battery attached. Install a battery in the Power Bay before starting the challenge.',
      },
      {
        slotId: 'rightWrist',
        missingMessage:
          'No gripper attached. Equip a gripper on the Right Wrist to lift the supply crate.',
      },
    ],

    // Post-run evaluation thresholds (FR-18, FR-21, AC-12)
    requirements: {
      minGripperStrength: 25, // Standard Gripper (12) fails; Heavy-Duty Gripper (35) passes (AC-05, AC-12)
      minTotalStrength: 30,   // Combined gripper + torso actuator/frame strength
      maxTotalWeight: 18,     // Prevents overloading the chassis
      minBatteryCapacity: 100, // Required energy reserve to finish the 12s run
    },

    // Used for optional scoring calculation (FR-23)
    baselines: {
      targetCost: 600,
      targetWeight: 10,
    },
  },
];

export const DEFAULT_CHALLENGE = CHALLENGES[0];