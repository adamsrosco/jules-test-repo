import React from 'react';
import { useStore } from '../store';
import { SpotLight } from '@react-three/drei';

// Reusable block for walls/floors
const Block = ({ position, args, color, ...props }) => (
  <mesh position={position} receiveShadow castShadow {...props}>
    <boxGeometry args={args} />
    <meshStandardMaterial color={color} roughness={0.7} />
  </mesh>
);

// A reusable Diorama Base (Floor, Left Wall, Back Wall)
// Made the walls lower and floor smaller to match the diorama feel exactly
const DioramaBase = ({ floorColor, wallColorLeft, wallColorBack }) => (
  <group>
    {/* Floor */}
    <Block position={[0, -0.1, 0]} args={[12, 0.2, 12]} color={floorColor} />
    {/* Left Wall */}
    <Block position={[-6, 3, 0]} args={[0.2, 6, 12]} color={wallColorLeft} />
    {/* Back Wall */}
    <Block position={[0, 3, -6]} args={[12, 6, 0.2]} color={wallColorBack} />
  </group>
);

// Helper for Architecture Table
const ArchitectureTable = ({ position, color, screenColor }) => (
  <group position={position}>
    {/* Desk */}
    <Block position={[0, 0, 0]} args={[3.5, 1.5, 2]} color={color} />
    {/* Machine */}
    <Block position={[1.2, 1, 0]} args={[0.5, 0.8, 0.8]} color="#111" />
    {/* Center Monitor */}
    <Block position={[0, 1, -0.4]} args={[0.8, 0.5, 0.1]} color="#222" />
    <mesh position={[0, 1, -0.34]}><boxGeometry args={[0.7, 0.4, 0.05]}/><meshBasicMaterial color={screenColor}/></mesh>
    {/* Left Monitor */}
    <group position={[-0.9, 1, -0.2]} rotation={[0, 0.5, 0]}>
      <Block position={[0, 0, 0]} args={[0.8, 0.5, 0.1]} color="#222" />
      <mesh position={[0, 0, 0.06]}><boxGeometry args={[0.7, 0.4, 0.05]}/><meshBasicMaterial color={screenColor}/></mesh>
    </group>
    {/* Right Monitor */}
    <group position={[0.9, 1, -0.2]} rotation={[0, -0.5, 0]}>
      <Block position={[0, 0, 0]} args={[0.8, 0.5, 0.1]} color="#222" />
      <mesh position={[0, 0, 0.06]}><boxGeometry args={[0.7, 0.4, 0.05]}/><meshBasicMaterial color={screenColor}/></mesh>
    </group>
  </group>
);

// --- Room 1: Software Architecture ---
function ArchitectureRoom({ position }) {
  const { devices, toggleDevice } = useStore();

  return (
    <group position={position}>
      <DioramaBase floorColor="#cfd8dc" wallColorLeft="#b0bec5" wallColorBack="#90a4ae" />
      <SpotLight position={[0, 6, 0]} angle={0.6} penumbra={0.5} intensity={0.8} castShadow />

      {/* Colorful Rugs */}
      <Block position={[3.5, 0.01, -1.5]} args={[4.5, 0.02, 3]} color="#ff9800" />
      <Block position={[3.5, 0.01, 2]} args={[4.5, 0.02, 3]} color="#00bcd4" />

      {/* Server Rack 1 */}
      <group position={[-1.5, 2, -4]}>
        <Block position={[0, 0, 0]} args={[2, 4, 2]} color="#263238" />
        <mesh
          position={[0, 1, 1.01]}
          onClick={(e) => { e.stopPropagation(); toggleDevice('server1'); }}
        >
          <boxGeometry args={[1.5, 0.3, 0.1]} />
          <meshStandardMaterial color={devices.server1 ? '#00e676' : '#d50000'} emissive={devices.server1 ? '#00e676' : '#d50000'} emissiveIntensity={0.5} />
        </mesh>
      </group>

      {/* Server Rack 2 */}
      <group position={[1, 2, -4]}>
        <Block position={[0, 0, 0]} args={[2, 4, 2]} color="#263238" />
        <mesh
          position={[0, -1, 1.01]}
          onClick={(e) => { e.stopPropagation(); toggleDevice('server2'); }}
        >
          <boxGeometry args={[1.5, 0.3, 0.1]} />
          <meshStandardMaterial color={devices.server2 ? '#00e676' : '#d50000'} emissive={devices.server2 ? '#00e676' : '#d50000'} emissiveIntensity={0.5} />
        </mesh>
      </group>

      {/* Network Rack */}
      <group position={[3.5, 2, -4.5]}>
        <Block position={[0, 0, 0]} args={[1.5, 4, 1.5]} color="#1a237e" />
        {/* Flashing lights on network rack */}
        <mesh position={[0, 1.5, 0.76]}><boxGeometry args={[1, 0.2, 0.1]}/><meshBasicMaterial color="#ffeb3b"/></mesh>
        <mesh position={[0, 1.0, 0.76]}><boxGeometry args={[1, 0.2, 0.1]}/><meshBasicMaterial color="#00bcd4"/></mesh>
        <mesh position={[0, 0.5, 0.76]}><boxGeometry args={[1, 0.2, 0.1]}/><meshBasicMaterial color="#4caf50"/></mesh>
        <mesh position={[0, 0.0, 0.76]}><boxGeometry args={[1, 0.2, 0.1]}/><meshBasicMaterial color="#ff9800"/></mesh>
        <mesh position={[0, -0.5, 0.76]}><boxGeometry args={[1, 0.2, 0.1]}/><meshBasicMaterial color="#e91e63"/></mesh>
      </group>

      {/* Table 1 */}
      <ArchitectureTable position={[3.5, 0.8, -1.5]} color="#455a64" screenColor="#00e676" />

      {/* Table 2 */}
      <ArchitectureTable position={[3.5, 0.8, 2]} color="#546e7a" screenColor="#2196f3" />

      {/* Leftover Container Boxes for some extra color, moved to top right to not block path */}
      <Block position={[-4, 0.5, -4]} args={[1.5, 1, 1.5]} color="#03a9f4" />
      <Block position={[-4, 1.6, -4]} args={[1.5, 1, 1.5]} color="#2196f3" />
      <Block position={[-4, 0.5, -2]} args={[1.5, 1, 1.5]} color="#0288d1" />
    </group>
  );
}

// --- Room 2: Cyber Security ---
function CyberRoom({ position }) {
  const { devices, toggleDevice } = useStore();

  return (
    <group position={position}>
      <DioramaBase floorColor="#1a1a1a" wallColorLeft="#111" wallColorBack="#222" />

      {/* Atmospheric Neon Lighting */}
      <pointLight position={[0, 3, -3]} color="#ff00ff" intensity={1} distance={8} />
      <pointLight position={[-3, 3, 0]} color="#00ffff" intensity={0.5} distance={8} />

      {/* Neon Strip on Back Wall */}
      <mesh position={[0, 4, -5.9]}>
        <boxGeometry args={[8, 0.1, 0.1]} />
        <meshBasicMaterial color="#ff00ff" />
      </mesh>

      {/* L-Shaped Desk */}
      <Block position={[2, 1, -4]} args={[5, 0.2, 2]} color="#333" />
      <Block position={[0, 1, -1]} args={[2, 0.2, 4]} color="#333" />

      {/* Chair */}
      <Block position={[2, 0.6, -1.5]} args={[1, 1, 1]} color="#d32f2f" />

      {/* Main Monitor */}
      <group position={[2.5, 1.8, -4.5]}>
        <Block position={[0, 0, 0]} args={[2, 1.2, 0.2]} color="#222" />
        <mesh
          position={[0, 0, 0.11]}
          onClick={(e) => { e.stopPropagation(); toggleDevice('casinoMonitor'); }}
        >
          <boxGeometry args={[1.8, 1, 0.05]} />
          <meshBasicMaterial color={devices.casinoMonitor ? '#ff0055' : '#000'} />
        </mesh>
      </group>

      {/* Side Monitor */}
      <group position={[0, 1.8, -3]} rotation={[0, 0.8, 0]}>
        <Block position={[0, 0, 0]} args={[1.5, 1, 0.2]} color="#222" />
        <mesh position={[0, 0, 0.11]}>
          <boxGeometry args={[1.3, 0.8, 0.05]} />
          <meshBasicMaterial color="#00ff00" />
        </mesh>
      </group>

      {/* Hacker Laptop */}
      <group position={[0, 1.2, -0.5]} rotation={[0, 1.5, 0]}>
        <Block position={[0, 0, 0]} args={[1, 0.05, 0.8]} color="#111" />
        <mesh
          position={[0, 0.4, -0.4]}
          rotation={[0.3, 0, 0]}
          onClick={(e) => { e.stopPropagation(); toggleDevice('hackerLaptop'); }}
        >
          <boxGeometry args={[1, 0.8, 0.05]} />
          <meshBasicMaterial color={devices.hackerLaptop ? '#00ff00' : '#000'} />
        </mesh>
      </group>

      {/* Couch for lounging */}
      <Block position={[3, 0.8, 3]} args={[3, 1.5, 1.5]} color="#b71c1c" />
    </group>
  );
}

// --- Room 3: iOS Native Dev ---
function IosRoom({ position }) {
  const { devices, toggleDevice } = useStore();

  return (
    <group position={position}>
      <DioramaBase floorColor="#eeeeee" wallColorLeft="#e0e0e0" wallColorBack="#f5f5f5" />
      <SpotLight position={[0, 5, 0]} angle={0.8} penumbra={0.3} intensity={1} castShadow />

      {/* Clean Modern Desk */}
      <Block position={[0, 1.2, -4]} args={[5, 0.1, 2]} color="#ffffff" />
      <Block position={[-2.2, 0.6, -4]} args={[0.2, 1.2, 1.8]} color="#b0bec5" />
      <Block position={[2.2, 0.6, -4]} args={[0.2, 1.2, 1.8]} color="#b0bec5" />

      {/* Ergonomic Chair */}
      <Block position={[0, 0.7, -1.5]} args={[1, 1.2, 1]} color="#455a64" />

      {/* Monitor (Apple Style) */}
      <group position={[0, 2.2, -4.5]}>
        <Block position={[0, 0, 0]} args={[2.5, 1.5, 0.1]} color="#cfd8dc" />
        <Block position={[0, -0.6, 0]} args={[0.2, 1, 0.2]} color="#cfd8dc" />
        <mesh position={[0, 0, 0.06]}>
          <boxGeometry args={[2.4, 1.4, 0.05]} />
          <meshBasicMaterial color="#e3f2fd" />
        </mesh>
      </group>

      {/* MacBook */}
      <group position={[-1.5, 1.25, -3.5]} rotation={[0, 0.4, 0]}>
        <Block position={[0, 0, 0]} args={[1, 0.02, 0.8]} color="#cfd8dc" />
        <mesh
          position={[0, 0.4, -0.4]}
          rotation={[0.2, 0, 0]}
          onClick={(e) => { e.stopPropagation(); toggleDevice('macBook'); }}
        >
          <boxGeometry args={[1, 0.7, 0.02]} />
          <meshBasicMaterial color={devices.macBook ? '#2196f3' : '#111'} />
        </mesh>
      </group>

      {/* iPad Pro */}
      <group position={[1.5, 1.25, -3.5]} rotation={[0, -0.3, 0]}>
        <mesh onClick={(e) => { e.stopPropagation(); toggleDevice('ipad'); }}>
          <boxGeometry args={[0.8, 0.05, 1]} />
          <meshStandardMaterial color={devices.ipad ? '#ffeb3b' : '#37474f'} />
        </mesh>
      </group>

      {/* Bookshelf / Decor */}
      <Block position={[5, 3, -3]} args={[1.5, 6, 2]} color="#ffffff" />
      <Block position={[5, 1.5, -3]} args={[1.4, 0.2, 1.9]} color="#90a4ae" />
      <Block position={[5, 4, -3]} args={[1.4, 0.2, 1.9]} color="#90a4ae" />
    </group>
  );
}

// --- Room 4: Basement Hobby Electronics ---
function BasementRoom({ position }) {
  const { devices, toggleDevice } = useStore();

  return (
    <group position={position}>
      <DioramaBase floorColor="#4e342e" wallColorLeft="#5d4037" wallColorBack="#3e2723" />
      <SpotLight position={[0, 4, 0]} angle={0.8} penumbra={1} intensity={0.8} color="#ffcc80" castShadow />

      {/* Heavy Wooden Workbench */}
      <Block position={[0, 1.2, -3]} args={[7, 0.2, 3]} color="#5d4037" />
      <Block position={[-3.2, 0.6, -3]} args={[0.3, 1.2, 2.8]} color="#4e342e" />
      <Block position={[3.2, 0.6, -3]} args={[0.3, 1.2, 2.8]} color="#4e342e" />

      {/* Stool */}
      <Block position={[0, 0.5, 0]} args={[1, 1, 1]} color="#795548" />

      {/* Shelving on Back Wall */}
      <Block position={[0, 3.5, -5]} args={[6, 0.2, 1.5]} color="#5d4037" />
      {/* Random Boxes on Shelf */}
      <Block position={[-1.5, 4, -5]} args={[1, 0.8, 1]} color="#8d6e63" />
      <Block position={[1, 4.2, -5]} args={[1.2, 1, 0.8]} color="#9e9e9e" />

      {/* Oscilloscope */}
      <group position={[-2, 1.7, -3.5]}>
        <Block position={[0, 0, 0]} args={[1.5, 1, 1.2]} color="#757575" />
        <mesh
          position={[0, 0, 0.61]}
          onClick={(e) => { e.stopPropagation(); toggleDevice('oscilloscope'); }}
        >
          <boxGeometry args={[1.2, 0.8, 0.05]} />
          <meshBasicMaterial color={devices.oscilloscope ? '#64dd17' : '#1b5e20'} />
        </mesh>
      </group>

      {/* Soldering Station */}
      <group position={[2.5, 1.5, -3]}>
        <Block position={[0, 0, 0]} args={[0.8, 0.8, 0.8]} color="#424242" />
        <mesh
          position={[-0.6, 0.2, 0]}
          rotation={[0, 0, 0.5]}
          onClick={(e) => { e.stopPropagation(); toggleDevice('solderingIron'); }}
        >
          <boxGeometry args={[1.2, 0.1, 0.1]} />
          <meshStandardMaterial color={devices.solderingIron ? '#ff5722' : '#757575'} emissive={devices.solderingIron ? '#ff5722' : '#000'} />
        </mesh>
      </group>

      {/* Breadboard & Components */}
      <Block position={[0, 1.4, -2]} args={[2, 0.1, 1]} color="#eeeeee" />
      {/* Tiny LEDs on breadboard */}
      <mesh position={[-0.4, 1.5, -2]}><boxGeometry args={[0.1, 0.2, 0.1]}/><meshBasicMaterial color="#f44336"/></mesh>
      <mesh position={[0, 1.5, -2]}><boxGeometry args={[0.1, 0.2, 0.1]}/><meshBasicMaterial color="#4caf50"/></mesh>
      <mesh position={[0.4, 1.5, -2]}><boxGeometry args={[0.1, 0.2, 0.1]}/><meshBasicMaterial color="#2196f3"/></mesh>
    </group>
  );
}

// --- Stairs connecting the floors ---
function Stairs({ startPosition, drop }) {
  const stepCount = 25;
  const stepHeight = drop / stepCount;
  // Floor size is 12x12. (-6 to 6). So we want to traverse from z = -5 to z = 5.
  // Distance is 10. Depth is 10 / 25 = 0.4
  const stepDepth = 0.4;
  const steps = [];

  for (let i = 0; i < stepCount; i++) {
    steps.push(
      <Block
        key={i}
        position={[
          startPosition[0] - 5, // Top left corner X
          startPosition[1] - (i * stepHeight) - stepHeight/2,
          startPosition[2] - 5 + (i * stepDepth) // Top left corner Z going to Bottom left corner
        ]}
        args={[1.5, stepHeight, stepDepth]}
        color="#546e7a"
      />
    );
  }

  return <group>{steps}</group>;
}

export default function Rooms() {
  const floorHeight = 25; // Even larger spacing to fit avatar walking path

  return (
    <group>
      <ArchitectureRoom position={[0, 0, 0]} />
      <Stairs startPosition={[0, 0, 0]} drop={floorHeight} />

      <CyberRoom position={[0, -floorHeight, 0]} />
      <Stairs startPosition={[0, -floorHeight, 0]} drop={floorHeight} />

      <IosRoom position={[0, -floorHeight * 2, 0]} />
      <Stairs startPosition={[0, -floorHeight * 2, 0]} drop={floorHeight} />

      <BasementRoom position={[0, -floorHeight * 3, 0]} />
    </group>
  );
}
