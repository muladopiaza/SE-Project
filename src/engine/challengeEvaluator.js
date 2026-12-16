/**
 * Evaluates a robot's stats against a challenge's requirements.
 * Satisfies FR-18, FR-20, FR-21, FR-23, FR-24, AC-12, and AC-14.
 *
 * @param {Object} stats - Output from calculateBuildStats()
 * @param {Object} equippedParts - Map of { [slotId]: partId | null }
 * @param {Object} challenge - Challenge definition from CHALLENGES
 * @returns {{
 *   passed: boolean,
 *   animationKey: 'success' | 'fail-grip' | 'fail-lift' | 'fail-weight' | 'fail-battery',
 *   reasons: string[],
 *   remainingBattery: number,
 *   score: number,
 *   stars: number
 * }}
 */
export function evaluateChallenge(stats, equippedParts, challenge) {
  const { requirements, baselines, targetPayloadWeight, durationSeconds } = challenge;
  const reasons = [];
  let animationKey = 'success';

  // 1. Check Gripper Strength (AC-12 example: "gripper too weak for the object")
  if (stats.gripperStrength < requirements.minGripperStrength) {
    reasons.push(
      `Gripper too weak for the ${targetPayloadWeight} kg supply crate (gripper strength: ${stats.gripperStrength} kg, required: ${requirements.minGripperStrength} kg).`
    );
    if (animationKey === 'success') animationKey = 'fail-grip';
  }

  // 2. Check Total Lifting Strength
  if (stats.totalStrength < requirements.minTotalStrength) {
    reasons.push(
      `Overall lifting strength is too low to hoist and carry the load (total strength: ${stats.totalStrength} kg, required: ${requirements.minTotalStrength} kg).`
    );
    if (animationKey === 'success') animationKey = 'fail-lift';
  }

  // 3. Check Maximum Chassis Weight
  if (stats.totalWeight > requirements.maxTotalWeight) {
    reasons.push(
      `Robot is too heavy to cross the runway efficiently (total weight: ${stats.totalWeight} kg, max allowed: ${requirements.maxTotalWeight} kg).`
    );
    if (animationKey === 'success') animationKey = 'fail-weight';
  }

  // 4. Calculate Battery Drain & Check Capacity
  // Heavier robots draw slightly more power per second during the run
  const energyConsumed = Math.round(durationSeconds * (4 + stats.totalWeight * 0.3));
  const remainingBattery = Math.max(0, stats.batteryCapacity - energyConsumed);

  if (stats.batteryCapacity < requirements.minBatteryCapacity || remainingBattery <= 0) {
    reasons.push(
      `Battery capacity insufficient for the ${durationSeconds}s run (capacity: ${stats.batteryCapacity} Wh, estimated draw: ${energyConsumed} Wh).`
    );
    if (animationKey === 'success') animationKey = 'fail-battery';
  }

  const passed = reasons.length === 0;

  // Provide positive attribute feedback when the build succeeds (FR-21)
  if (passed) {
    reasons.push(
      `Gripper (${stats.gripperStrength} kg) and total strength (${stats.totalStrength} kg) safely lifted the ${targetPayloadWeight} kg crate.`
    );
    reasons.push(
      `Finished the ${durationSeconds}s runway with ${remainingBattery} Wh of battery remaining at a total weight of ${stats.totalWeight} kg.`
    );
  }

  // Optional score (0–100) & star count (FR-23 / AC-14)
  const score = calculateAttemptScore(passed, stats, remainingBattery, baselines);
  const stars = !passed ? 0 : score >= 85 ? 3 : score >= 65 ? 2 : 1;

  return {
    passed,
    animationKey,
    reasons,
    remainingBattery,
    score,
    stars,
  };
}

function calculateAttemptScore(passed, stats, remainingBattery, baselines) {
  if (!passed) return 0;

  const baseCompletion = 50;
  const batteryRatio = stats.batteryCapacity > 0 ? remainingBattery / stats.batteryCapacity : 0;
  const batteryBonus = Math.round(batteryRatio * 25);

  const weightPenalty = Math.max(0, Math.round((stats.totalWeight - baselines.targetWeight) * 2));
  const costPenalty = Math.max(0, Math.round((stats.totalCost - baselines.targetCost) / 20));
  const efficiencyBonus = Math.max(0, 25 - weightPenalty - costPenalty);

  return Math.min(100, Math.max(10, baseCompletion + batteryBonus + efficiencyBonus));
}