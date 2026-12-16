import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid } from '@react-three/drei';
import { HumanoidModel } from './HumanoidModel';
import { ChallengeStage } from './ChallengeStage';

export function RobotCanvas({
  mode = 'build', // 'build' | 'challenge'
  equippedParts,
  isRunning = false,
  animationKey = 'success',
  onChallengeComplete,
}) {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '420px', background: '#0b1120', borderRadius: '12px', overflow: 'hidden' }}>
      <Canvas shadows camera={{ position: [2.2, 1.8, 2.6], fov: 45 }}>
        <color attach="background" args={['#0b1120']} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 6, 4]} intensity={1.2} castShadow />

        <Grid
          position={[0, 0, 0]}
          args={[10, 10]}
          cellColor="#1e293b"
          sectionColor="#334155"
          fadeDistance={12}
        />

        {mode === 'build' ? (
          <HumanoidModel equippedParts={equippedParts} />
        ) : (
          <ChallengeStage
            equippedParts={equippedParts}
            isRunning={isRunning}
            animationKey={animationKey}
            onComplete={onChallengeComplete}
          />
        )}

        {/* Bounded rotate & zoom camera controls (FR-13, AC-07) */}
        <OrbitControls
          target={[0, 1.1, 0]}
          enablePan={false}
          minDistance={1.4}
          maxDistance={5.0}
          maxPolarAngle={Math.PI / 2 - 0.05}
        />
      </Canvas>
    </div>
  );
}