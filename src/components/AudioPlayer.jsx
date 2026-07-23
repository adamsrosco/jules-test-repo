import React, { useEffect, useRef } from 'react';
import { useStore } from '../store';
import { Volume2, VolumeX } from 'lucide-react';

export default function AudioPlayer() {
  const { audioEnabled, setAudioEnabled } = useStore();
  const audioCtxRef = useRef(null);
  const oscillatorRef = useRef(null);
  const gainNodeRef = useRef(null);

  useEffect(() => {
    if (audioEnabled) {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();

        // Simple ambient generative synth
        oscillatorRef.current = audioCtxRef.current.createOscillator();
        gainNodeRef.current = audioCtxRef.current.createGain();

        oscillatorRef.current.type = 'sine';
        oscillatorRef.current.frequency.setValueAtTime(110, audioCtxRef.current.currentTime); // A2

        gainNodeRef.current.gain.setValueAtTime(0.05, audioCtxRef.current.currentTime);

        oscillatorRef.current.connect(gainNodeRef.current);
        gainNodeRef.current.connect(audioCtxRef.current.destination);

        oscillatorRef.current.start();

        // Modulate frequency slightly for ambient feel
        const intervalId = setInterval(() => {
          if (audioCtxRef.current && oscillatorRef.current) {
            const newFreq = 110 + Math.random() * 20 - 10;
            oscillatorRef.current.frequency.setTargetAtTime(newFreq, audioCtxRef.current.currentTime, 2);
          }
        }, 3000);

        // Store intervalId so we can clean it up
        audioCtxRef.current.intervalId = intervalId;
      } else {
        if (audioCtxRef.current.state === 'suspended') {
          audioCtxRef.current.resume();
        }
        gainNodeRef.current.gain.setTargetAtTime(0.05, audioCtxRef.current.currentTime, 0.5);
      }
    } else {
      if (gainNodeRef.current && audioCtxRef.current) {
        gainNodeRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.5);
      }
    }

    return () => {
      if (audioCtxRef.current && audioCtxRef.current.intervalId) {
        clearInterval(audioCtxRef.current.intervalId);
      }
    };
  }, [audioEnabled]);

  return (
    <div style={{ position: 'absolute', top: '20px', right: '20px', zIndex: 1000 }}>
      <button
        onClick={() => setAudioEnabled(!audioEnabled)}
        style={{
          background: 'rgba(255,255,255,0.2)',
          border: 'none',
          borderRadius: '50%',
          width: '50px',
          height: '50px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: 'white',
          backdropFilter: 'blur(5px)'
        }}
      >
        {audioEnabled ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>
    </div>
  );
}
