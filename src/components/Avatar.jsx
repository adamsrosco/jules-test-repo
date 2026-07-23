import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll } from '@react-three/drei';
import { useStore } from '../store';

export default function Avatar({ position = [0, 0, 0], rotation = [0, 0, 0] }) {
  const groupRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();

  const scroll = useScroll();
  const currentFloor = useStore((state) => state.currentFloor);

  const skinColor = '#fcd0b4';
  const shirtColor = '#2196f3';
  const pantsColor = '#3f51b5';
  const shoeColor = '#333333';
  const hairColor = '#3e2723';

  useFrame((state, delta) => {
    if (!scroll) return;

    // We can infer walking speed from the scroll delta if we want, or just animate over time when moving
    // We'll calculate a continuous movement animation and apply it when scrolling.
    // For simplicity, we can just constantly walk, or walk based on an external 'isMoving' prop.
    // Let's make him walk continuously as an idle animation, or tied to time but scaled by movement.
    const t = state.clock.getElapsedTime();
    const walkCycle = Math.sin(t * 5);

    // Animate arms and legs
    if (leftArmRef.current) leftArmRef.current.rotation.x = walkCycle * 0.5;
    if (rightArmRef.current) rightArmRef.current.rotation.x = -walkCycle * 0.5;
    if (leftLegRef.current) leftLegRef.current.rotation.x = -walkCycle * 0.5;
    if (rightLegRef.current) rightLegRef.current.rotation.x = walkCycle * 0.5;

    // Slight bobbing of the main group
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.abs(Math.cos(t * 5)) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={0.5}>
      {/* Head */}
      <group position={[0, 1.5, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.6, 0.6, 0.6]} />
          <meshStandardMaterial color={skinColor} />
        </mesh>

        {/* Glasses */}
        <mesh position={[-0.15, 0.1, 0.31]}>
          <boxGeometry args={[0.2, 0.1, 0.05]} />
          <meshStandardMaterial color="#222" />
        </mesh>
        <mesh position={[0.15, 0.1, 0.31]}>
          <boxGeometry args={[0.2, 0.1, 0.05]} />
          <meshStandardMaterial color="#222" />
        </mesh>
        <mesh position={[0, 0.1, 0.31]}>
          <boxGeometry args={[0.1, 0.02, 0.05]} />
          <meshStandardMaterial color="#222" />
        </mesh>

        {/* Goatee */}
        <mesh position={[0, -0.2, 0.31]}>
          <boxGeometry args={[0.3, 0.1, 0.05]} />
          <meshStandardMaterial color={hairColor} />
        </mesh>
        <mesh position={[-0.15, -0.1, 0.31]}>
          <boxGeometry args={[0.05, 0.2, 0.05]} />
          <meshStandardMaterial color={hairColor} />
        </mesh>
        <mesh position={[0.15, -0.1, 0.31]}>
          <boxGeometry args={[0.05, 0.2, 0.05]} />
          <meshStandardMaterial color={hairColor} />
        </mesh>

        {/* Dynamic Hats based on Floor */}
        {currentFloor === 0 && (
           // Hard hat (Software Architecture)
           <mesh position={[0, 0.35, 0]}>
             <boxGeometry args={[0.7, 0.2, 0.7]} />
             <meshStandardMaterial color="#ffc107" />
           </mesh>
        )}
        {currentFloor === 1 && (
           // Hoodie/Beanie (Cyber Security)
           <mesh position={[0, 0.35, 0]}>
             <boxGeometry args={[0.62, 0.2, 0.62]} />
             <meshStandardMaterial color="#1a1a1a" />
           </mesh>
        )}
        {currentFloor === 2 && (
           // Cap (iOS Native)
           <group position={[0, 0.35, 0]}>
             <mesh>
               <boxGeometry args={[0.62, 0.15, 0.62]} />
               <meshStandardMaterial color="#f2f2f2" />
             </mesh>
             <mesh position={[0, -0.05, 0.3]}>
               <boxGeometry args={[0.62, 0.05, 0.3]} />
               <meshStandardMaterial color="#f2f2f2" />
             </mesh>
           </group>
        )}
        {currentFloor === 3 && (
           // Goggles/Headband (Electronics Hobby)
           <group position={[0, 0.1, 0]}>
             <mesh position={[0, 0.15, 0]}>
               <boxGeometry args={[0.62, 0.1, 0.62]} />
               <meshStandardMaterial color="#b71c1c" />
             </mesh>
           </group>
        )}
      </group>

      {/* Torso */}
      <mesh position={[0, 0.7, 0]} castShadow>
        <boxGeometry args={[0.8, 1, 0.4]} />
        <meshStandardMaterial color={shirtColor} />
      </mesh>

      {/* Left Arm */}
      <group position={[-0.55, 1.1, 0]} ref={leftArmRef}>
        <mesh position={[0, -0.4, 0]} castShadow>
          <boxGeometry args={[0.3, 0.8, 0.3]} />
          <meshStandardMaterial color={skinColor} />
        </mesh>
      </group>

      {/* Right Arm */}
      <group position={[0.55, 1.1, 0]} ref={rightArmRef}>
        <mesh position={[0, -0.4, 0]} castShadow>
          <boxGeometry args={[0.3, 0.8, 0.3]} />
          <meshStandardMaterial color={skinColor} />
        </mesh>
      </group>

      {/* Left Leg */}
      <group position={[-0.2, 0.2, 0]} ref={leftLegRef}>
        <mesh position={[0, -0.4, 0]} castShadow>
          <boxGeometry args={[0.35, 0.8, 0.35]} />
          <meshStandardMaterial color={pantsColor} />
        </mesh>
        <mesh position={[0, -0.85, 0.05]} castShadow>
          <boxGeometry args={[0.36, 0.15, 0.45]} />
          <meshStandardMaterial color={shoeColor} />
        </mesh>
      </group>

      {/* Right Leg */}
      <group position={[0.2, 0.2, 0]} ref={rightLegRef}>
        <mesh position={[0, -0.4, 0]} castShadow>
          <boxGeometry args={[0.35, 0.8, 0.35]} />
          <meshStandardMaterial color={pantsColor} />
        </mesh>
        <mesh position={[0, -0.85, 0.05]} castShadow>
          <boxGeometry args={[0.36, 0.15, 0.45]} />
          <meshStandardMaterial color={shoeColor} />
        </mesh>
      </group>
    </group>
  );
}
