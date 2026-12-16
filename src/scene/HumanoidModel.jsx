import React from 'react';
import { ATTACHMENT_SLOTS } from '../data/attachmentSlots';
import { PARTS_BY_ID } from '../data/partsCatalog';
import { PartMesh } from './PartMesh';

export function HumanoidModel({ equippedParts, rightArmAngle = 0 }) {
  return (
    <group name="base-humanoid">
      {/* Ground pedestal */}
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <cylinderGeometry args={[0.9, 1.0, 0.04, 32]} />
        <meshStandardMaterial color="#1e293b" metalness={0.3} roughness={0.7} />
      </mesh>

      {/* Left & Right Legs */}
      <mesh position={[-0.22, 0.48, 0]} castShadow>
        <capsuleGeometry args={[0.1, 0.65, 8, 16]} />
        <meshStandardMaterial color="#475569" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0.22, 0.48, 0]} castShadow>
        <capsuleGeometry args={[0.1, 0.65, 8, 16]} />
        <meshStandardMaterial color="#475569" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Pelvis & Torso Chassis */}
      <mesh position={[0, 0.92, 0]} castShadow>
        <boxGeometry args={[0.52, 0.16, 0.28]} />
        <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.32, 0]} castShadow>
        <boxGeometry args={[0.58, 0.56, 0.3]} />
        <meshStandardMaterial color="#64748b" metalness={0.6} roughness={0.35} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.82, 0]} castShadow>
        <boxGeometry args={[0.3, 0.3, 0.3]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.5} roughness={0.35} />
      </mesh>

      {/* Left Arm */}
      <mesh position={[-0.44, 1.28, 0]} castShadow>
        <capsuleGeometry args={[0.08, 0.48, 8, 16]} />
        <meshStandardMaterial color="#475569" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Right Arm + Wrist Attachment Point (rotates during lift animation) */}
      <group position={[0.44, 1.5, 0]} rotation={[-rightArmAngle, 0, 0]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <capsuleGeometry args={[0.08, 0.44, 8, 16]} />
          <meshStandardMaterial color="#475569" metalness={0.5} roughness={0.4} />
        </mesh>

        {/* Subtle glowing socket indicator on Right Wrist */}
        <mesh position={[0, -0.5, 0]}>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.6} />
        </mesh>

        {equippedParts.rightWrist && (
          <PartMesh
            part={PARTS_BY_ID[equippedParts.rightWrist]}
            position={[0, -0.54, 0]}
          />
        )}
      </group>

      {/* Remaining Attachment Slots (torsoCore, headSensor, batteryBay) */}
      {Object.entries(ATTACHMENT_SLOTS).map(([slotId, slot]) => {
        if (slotId === 'rightWrist') return null;
        const partId = equippedParts[slotId];
        if (!partId) return null;

        return (
          <PartMesh
            key={slotId}
            part={PARTS_BY_ID[partId]}
            position={slot.position}
          />
        );
      })}
    </group>
  );
}