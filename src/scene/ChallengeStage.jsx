import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { HumanoidModel } from './HumanoidModel';

export function ChallengeStage({ equippedParts, isRunning, animationKey, onComplete }) {
  const robotRef = useRef();
  const crateRef = useRef();
  const elapsedRef = useRef(0);
  const completedRef = useRef(false);
  const [armAngle, setArmAngle] = useState(0);

  useFrame((_, delta) => {
    if (!isRunning || completedRef.current) return;

    elapsedRef.current += delta;
    const t = elapsedRef.current;

    // 6-second crisp scripted demo sequence (well under AC-11's 30-second limit)
    if (t < 1.5) {
      // Phase 1: Reach arm forward toward crate
      const progress = t / 1.5;
      setArmAngle(progress * 1.1);
    } else if (t < 3.5) {
      // Phase 2: Attempt lift based on rule outcome
      const progress = (t - 1.5) / 2.0;
      if (animationKey === 'success') {
        setArmAngle(1.1 + progress * 0.4);
        if (crateRef.current) {
          crateRef.current.position.y = 0.25 + progress * 0.55;
        }
      } else if (animationKey === 'fail-grip' || animationKey === 'fail-lift') {
        // Crate wobbles and slips back down
        if (crateRef.current) {
          crateRef.current.position.y = 0.25 + Math.sin(progress * Math.PI) * 0.12;
        }
      }
    } else if (t < 5.5) {
      // Phase 3: Advance along runway if successful (or stall on battery/weight failure)
      const progress = (t - 3.5) / 2.0;
      if (animationKey === 'success' && robotRef.current && crateRef.current) {
        const zOffset = progress * 1.6;
        robotRef.current.position.z = zOffset;
        crateRef.current.position.z = 0.65 + zOffset;
      }
    } else {
      completedRef.current = true;
      onComplete();
    }
  });

  return (
    <group>
      {/* Runway floor */}
      <mesh position={[0, -0.01, 0.8]} receiveShadow>
        <boxGeometry args={[3.2, 0.02, 5.0]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>

      {/* Robot */}
      <group ref={robotRef} position={[0, 0, 0]}>
        <HumanoidModel equippedParts={equippedParts} rightArmAngle={armAngle} />
      </group>

      {/* 25 kg Supply Crate */}
      <mesh ref={crateRef} position={[0.45, 0.25, 0.65]} castShadow>
        <boxGeometry args={[0.45, 0.45, 0.45]} />
        <meshStandardMaterial color="#d97706" roughness={0.6} />
      </mesh>
    </group>
  );
}