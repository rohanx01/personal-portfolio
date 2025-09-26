// src/components/Experience.tsx
'use client';
import { Canvas } from '@react-three/fiber';
import { Physics, RigidBody } from '@react-three/rapier';
import type { IJoystickUpdateEvent } from 'react-joystick-component';
import { useControls } from '@/stores/useControls';
import { KeyboardControls } from './KeyboardControls';
import { Player } from './Player';
import dynamic from 'next/dynamic'; // <-- Step 1: Import dynamic

// Step 2: Dynamically import the Joystick and disable Server-Side Rendering (SSR) for it
const Joystick = dynamic(
  () => import('react-joystick-component').then((mod) => mod.Joystick),
  { ssr: false }
);

export default function Experience() {
  const handleMove = (event: IJoystickUpdateEvent) => {
    useControls.setState({
      forward: event.y! > 0,
      backward: event.y! < 0,
      left: event.x! < 0,
      right: event.x! > 0,
    });
  };

  const handleStop = () => {
    useControls.setState({
      forward: false,
      backward: false,
      left: false,
      right: false,
    });
  };

  return (
    <div className="w-screen h-screen relative">
      <KeyboardControls />
      <div className="absolute bottom-12 left-12 z-10">
        {/* This will now only render on the client, fixing the error */}
        <Joystick size={100} baseColor="gray" stickColor="black" move={handleMove} stop={handleStop} />
      </div>
      <Canvas camera={{ position: [0, 5, 10], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} />
        <Physics>
          <Player />
          <RigidBody type="fixed">
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[100, 100]} />
              <meshStandardMaterial color="gray" />
            </mesh>
          </RigidBody>
        </Physics>
      </Canvas>
    </div>
  );
}