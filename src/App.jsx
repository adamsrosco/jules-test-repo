import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll } from '@react-three/drei';
import Scene from './components/Scene';
import ExperienceText from './components/ExperienceText';
import AudioPlayer from './components/AudioPlayer';

export default function App() {
  return (
    <>
      <AudioPlayer />
      <Canvas shadows camera={{ position: [0, 2, 6], fov: 50 }}>
        <color attach="background" args={['#1a1a2e']} />
        <Suspense fallback={null}>
          <ScrollControls pages={4} damping={0.2}>
            <Scene />
            <Scroll html>
              <ExperienceText />
            </Scroll>
          </ScrollControls>
        </Suspense>
      </Canvas>
      <div className="loader" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: 'white', pointerEvents: 'none', zIndex: -1 }}>
        Loading...
      </div>
    </>
  );
}
