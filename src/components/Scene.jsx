import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll } from '@react-three/drei';
import Avatar from './Avatar';
import Rooms from './Rooms';
import { useStore } from '../store';
import * as THREE from 'three';

export default function Scene() {
  const scroll = useScroll();
  const { setCurrentFloor } = useStore();
  const cameraGroupRef = useRef();

  const floorHeight = 15;
  const totalFloors = 4;

  useFrame((state, delta) => {
    const offset = scroll.offset;
    const floorIndex = Math.min(Math.floor(offset * totalFloors), totalFloors - 1);
    setCurrentFloor(floorIndex);

    // Calculate vertical position to move the entire camera rig down
    const targetY = -offset * (totalFloors - 1) * floorHeight;

    if (cameraGroupRef.current) {
      cameraGroupRef.current.position.y += (targetY - cameraGroupRef.current.position.y) * 4 * delta;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.4} />

      {/* Group that moves down as we scroll */}
      <group ref={cameraGroupRef}>
        {/* Avatar positioned in the room */}
        <Avatar position={[1, 0.5, 2]} rotation={[0, Math.PI, 0]} />

        {/* Adjusted Camera to look directly at the diorama center and zoom out */}
        {/* position.x and position.z pushed out further, y kept high */}
        <perspectiveCamera
          makeDefault
          position={[18, 12, 18]}
          rotation={[-Math.PI/6, Math.PI/4, 0]}
          fov={50}
        />
        <directionalLight position={[10, 15, 10]} intensity={1} castShadow />
      </group>

      {/* Adding a slight offset to center the room in view */}
      <group position={[2, 0, 2]}>
        <Rooms />
      </group>
    </group>
  );
}
