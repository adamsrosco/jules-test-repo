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

    // Default to end state if we're past the last floor
    if (currentFloor >= totalFloors - 1) {
      return {
        position: new THREE.Vector3(0, startY + 0.5, 0),
        rotation: 0
      };
    }

    const p = new THREE.Vector3();
    let rot = 0;

    // Timeline for a single floor:
    // 0.0 - 0.2: Wait / idle in room
    // 0.2 - 0.4: Walk to the right side (towards stairs)
    // 0.4 - 0.6: Turn and walk forward to top of stairs
    // 0.6 - 1.0: Walk down the stairs to the next floor

    if (progress < 0.2) {
      // Idle in center
      p.set(0, startY + 0.5, 0);
      rot = 0;
    } else if (progress < 0.4) {
      // Walk right
      const t = (progress - 0.2) / 0.2;
      p.set(THREE.MathUtils.lerp(0, 4, t), startY + 0.5, 0);
      rot = -Math.PI / 2;
    } else if (progress < 0.6) {
      // Walk forward to stairs
      const t = (progress - 0.4) / 0.2;
      p.set(4, startY + 0.5, THREE.MathUtils.lerp(0, 4, t));
      rot = 0;
    } else {
      // Walk down stairs
      const t = (progress - 0.6) / 0.4;
      p.set(4, THREE.MathUtils.lerp(startY + 0.5, endY + 0.5, t), THREE.MathUtils.lerp(4, 16, t));
      rot = 0;
    }

    return { position: p, rotation: rot };
  };

  useFrame((state, delta) => {
    const offset = scroll.offset;

    // Global progress from 0 to totalFloors - 1
    const globalProgress = offset * (totalFloors - 1);

    const floorIndex = Math.min(Math.floor(globalProgress), totalFloors - 1);
    setCurrentFloor(floorIndex);

    // Local progress within the current floor (0 to 1)
    let localProgress = globalProgress - floorIndex;
    if (floorIndex === totalFloors - 1) localProgress = 0; // stop moving on last floor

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
