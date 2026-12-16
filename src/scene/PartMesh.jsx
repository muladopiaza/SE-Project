import React, { Component, Suspense } from 'react';
import { useGLTF } from '@react-three/drei';

// Distinct procedural shapes per part ID so every attachment looks visually unique
// even before your Blender .glb files are ready (FR-14)
function PlaceholderPartMesh({ part }) {
  switch (part.id) {
    case 'gripper-standard':
      return (
        <mesh castShadow>
          <boxGeometry args={[0.16, 0.22, 0.16]} />
          <meshStandardMaterial color="#38bdf8" metalness={0.6} roughness={0.3} />
        </mesh>
      );
    case 'gripper-heavy':
      return (
        <mesh castShadow>
          <boxGeometry args={[0.28, 0.34, 0.28]} />
          <meshStandardMaterial color="#f97316" metalness={0.7} roughness={0.25} />
        </mesh>
      );
    case 'motor-servo-basic':
    case 'motor-hydraulic-pro':
      return (
        <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.14, 0.14, 0.36, 16]} />
          <meshStandardMaterial
            color={part.id === 'motor-hydraulic-pro' ? '#ef4444' : '#a855f7'}
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>
      );
    case 'sensor-optical':
      return (
        <mesh castShadow>
          <boxGeometry args={[0.24, 0.1, 0.14]} />
          <meshStandardMaterial color="#22c55e" emissive="#15803d" emissiveIntensity={0.4} />
        </mesh>
      );
    case 'battery-lithium-small':
    case 'battery-high-cap':
      return (
        <mesh castShadow>
          <boxGeometry
            args={part.id === 'battery-high-cap' ? [0.32, 0.38, 0.16] : [0.24, 0.28, 0.12]}
          />
          <meshStandardMaterial
            color={part.id === 'battery-high-cap' ? '#eab308' : '#84cc16'}
            metalness={0.4}
            roughness={0.4}
          />
        </mesh>
      );
    default:
      return (
        <mesh castShadow>
          <boxGeometry args={[0.38, 0.42, 0.26]} />
          <meshStandardMaterial color="#64748b" metalness={0.5} roughness={0.4} />
        </mesh>
      );
  }
}

function LoadedGltfModel({ modelPath }) {
  const { scene } = useGLTF(modelPath);
  return <primitive object={scene.clone()} />;
}

class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidUpdate(prevProps) {
    if (prevProps.modelPath !== this.props.modelPath && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function PartMesh({ part, position }) {
  if (!part) return null;

  const fallbackMesh = <PlaceholderPartMesh part={part} />;

  return (
    <group position={position}>
      <ModelErrorBoundary modelPath={part.modelPath} fallback={fallbackMesh}>
        <Suspense fallback={fallbackMesh}>
          <LoadedGltfModel modelPath={part.modelPath} />
        </Suspense>
      </ModelErrorBoundary>
    </group>
  );
}