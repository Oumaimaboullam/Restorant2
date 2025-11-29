import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';

interface FoodModel3DProps {
  type: 'plate' | 'bowl' | 'glass' | 'pizza';
  color?: string;
}

export const FoodModel3D: React.FC<FoodModel3DProps> = ({ type, color = '#ff6b6b' }) => {
  const meshRef = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  if (type === 'plate') {
    return (
      <mesh ref={meshRef} castShadow>
        <cylinderGeometry args={[1.5, 1.5, 0.2, 32]} />
        <meshStandardMaterial color={color} metalness={0.3} roughness={0.4} />
      </mesh>
    );
  }

  if (type === 'bowl') {
    return (
      <mesh ref={meshRef} castShadow>
        <sphereGeometry args={[1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={color} metalness={0.2} roughness={0.6} />
      </mesh>
    );
  }

  if (type === 'glass') {
    return (
      <mesh ref={meshRef} castShadow>
        <cylinderGeometry args={[0.6, 0.5, 2, 32]} />
        <meshPhysicalMaterial
          color={color}
          transparent
          opacity={0.6}
          metalness={0.1}
          roughness={0.1}
          transmission={0.9}
        />
      </mesh>
    );
  }

  if (type === 'pizza') {
    return (
      <group ref={meshRef}>
        <mesh castShadow position={[0, 0, 0]}>
          <cylinderGeometry args={[1.5, 1.5, 0.3, 32]} />
          <meshStandardMaterial color="#f4a460" metalness={0.1} roughness={0.8} />
        </mesh>
        <mesh castShadow position={[0, 0.2, 0]}>
          <cylinderGeometry args={[1.4, 1.4, 0.05, 32]} />
          <meshStandardMaterial color="#c41e3a" metalness={0.0} roughness={0.9} />
        </mesh>
      </group>
    );
  }

  return null;
};
