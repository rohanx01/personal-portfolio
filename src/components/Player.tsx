// In your Player component file
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody } from '@react-three/rapier';
import { useControls } from '@/stores/useControls';
import * as THREE from 'three';

export function Player() {
  const playerRef = useRef<any>();
  const { forward, backward, left, right } = useControls(); // Read controls state

  useFrame(() => {
    if (!playerRef.current) return;

    const impulse = new THREE.Vector3();
    const impulseStrength = 2.5;

    if (forward) {
      impulse.z -= impulseStrength;
    }
    if (backward) {
      impulse.z += impulseStrength;
    }
    if (left) {
      impulse.x -= impulseStrength;
    }
    if (right) {
      impulse.x += impulseStrength;
    }
    
    // Apply the impulse to the rigid body
    playerRef.current.applyImpulse(impulse, true);
  });

  return (
    <RigidBody ref={playerRef} position={[0, 1, 0]} colliders="cuboid">
      <mesh>
        <boxGeometry />
        <meshStandardMaterial color="hotpink" />
      </mesh>
    </RigidBody>
  );
}