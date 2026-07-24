import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll, OrthographicCamera } from '@react-three/drei';
import Avatar from './Avatar';
import Rooms from './Rooms';
import { useStore } from '../store';
import * as THREE from 'three';

export default function Scene() {
  const scroll = useScroll();
  const { setCurrentFloor } = useStore();
  const avatarRef = useRef();
  const cameraGroupRef = useRef();

  const floorHeight = 25;
  const totalFloors = 4;

  // Define a keyframe path for a single floor's journey
  // Range: 0 to 1 (representing progress through ONE floor)
  const getFloorPath = (progress, currentFloor) => {
    const startY = -currentFloor * floorHeight;
    const endY = -(currentFloor + 1) * floorHeight;
    const p = new THREE.Vector3();
    let rot = 0;

    if (currentFloor === totalFloors - 1) {
      // Last floor logic: just walk to center and idle
      if (progress < 0.2) {
        const t = progress / 0.2;
        p.set(THREE.MathUtils.lerp(-5, 0, t), startY + 0.5, THREE.MathUtils.lerp(5, 0, t));
        rot = Math.atan2(5, -5);
      } else {
        p.set(0, startY + 0.5, 0);
        rot = Math.PI / 4;
      }
      return { position: p, rotation: rot };
    }

    // Normal floor logic
    if (progress < 0.2) {
      // Walk from bottom left (-5, 5) to center (0, 0)
      const t = progress / 0.2;
      p.set(THREE.MathUtils.lerp(-5, 0, t), startY + 0.5, THREE.MathUtils.lerp(5, 0, t));
      rot = Math.atan2(5, -5);
    } else if (progress < 0.4) {
      // Idle at center
      p.set(0, startY + 0.5, 0);
      rot = Math.PI / 4;
    } else if (progress < 0.6) {
      // Walk from center (0, 0) to stairs start (-5, -5)
      const t = (progress - 0.4) / 0.2;
      p.set(THREE.MathUtils.lerp(0, -5, t), startY + 0.5, THREE.MathUtils.lerp(0, -5, t));
      rot = Math.atan2(-5, -5);
    } else {
      // Walk down stairs from (-5, -5) down to (-5, 5) on the next floor
      const t = (progress - 0.6) / 0.4;
      p.set(-5, THREE.MathUtils.lerp(startY + 0.5, endY + 0.5, t), THREE.MathUtils.lerp(-5, 5, t));
      rot = Math.atan2(0, 10);
    }

    return { position: p, rotation: rot };
  };

  useFrame((state, delta) => {
    const offset = scroll.offset;

    // Global progress from 0 to totalFloors - 0.8 so the avatar walks to the center on the last floor
    const globalProgress = offset * (totalFloors - 0.8);

    const floorIndex = Math.min(Math.floor(globalProgress), totalFloors - 1);
    setCurrentFloor(floorIndex);

    // Local progress within the current floor (0 to 1)
    let localProgress = globalProgress - floorIndex;

    const { position, rotation } = getFloorPath(localProgress, floorIndex);

    // Update Avatar
    if (avatarRef.current) {
      avatarRef.current.position.copy(position);
      // Smoothly interpolate rotation
      avatarRef.current.rotation.y = THREE.MathUtils.lerp(avatarRef.current.rotation.y, rotation, 10 * delta);
    }

    // Camera Rig should follow the avatar's Y position
    // We want the camera to look down at the avatar.
    if (cameraGroupRef.current && avatarRef.current) {
      const targetY = position.y;
      cameraGroupRef.current.position.y += (targetY - cameraGroupRef.current.position.y) * 5 * delta;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 20, 10]} intensity={1.2} castShadow />

      {/* Group that moves down as we scroll */}
      <group ref={cameraGroupRef}>
        {/* Isometric Orthographic Camera */}
        <OrthographicCamera
          makeDefault
          position={[20, 20, 20]}
          zoom={35}
          near={-100}
          far={200}
          onUpdate={c => c.lookAt(0, -2, 0)}
        />
      </group>

      <group position={[0, 0, 0]}>
        <Rooms />

        {/* Avatar is now placed in the world space, not parented to the camera rig */}
        <group ref={avatarRef}>
          <Avatar />
        </group>
      </group>
    </group>
  );
}
