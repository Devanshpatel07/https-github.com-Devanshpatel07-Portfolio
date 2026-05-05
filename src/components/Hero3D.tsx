import { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Float, Sphere, MeshDistortMaterial, Line, Stars, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

function DataPulse({ start, end, delay = 0 }: { start: [number, number, number], end: [number, number, number], delay?: number }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const [vStart] = useState(() => new THREE.Vector3(...start));
  const [vEnd] = useState(() => new THREE.Vector3(...end));

  useFrame((state) => {
    const t = ((state.clock.getElapsedTime() + delay) % 3) / 3;
    meshRef.current.position.lerpVectors(vStart, vEnd, t);
    meshRef.current.scale.setScalar(Math.sin(t * Math.PI) * 0.15);
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshStandardMaterial color="#60a5fa" emissive="#3b82f6" emissiveIntensity={5} />
    </mesh>
  );
}

function BlockchainNode({ position, size = 0.2 }: { position: [number, number, number], size?: number }) {
  return (
    <mesh position={position}>
      <octahedronGeometry args={[size, 0]} />
      <meshStandardMaterial 
        color="#3b82f6" 
        emissive="#3b82f6" 
        emissiveIntensity={0.5}
        wireframe
      />
    </mesh>
  );
}

function BlockchainChain() {
  const nodes = useMemo(() => [
    [0, 0, 0], [1.5, 1, -1], [-1.5, -1, 1],
    [2, -1, 0.5], [-1, 1.5, -0.5], [0, -2, -1.5],
    [-2, 0.5, -1], [1, -1.5, 2]
  ] as [number, number, number][], []);

  const groupRef = useRef<THREE.Group>(null!);
  const { mouse } = useThree();

  useFrame((state) => {
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, (mouse.x * Math.PI) / 10, 0.1);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -(mouse.y * Math.PI) / 10, 0.1);
    groupRef.current.position.y = Math.sin(state.clock.getElapsedTime()) * 0.2;
  });

  const connections = [
    [nodes[0], nodes[1]], [nodes[0], nodes[2]],
    [nodes[1], nodes[3]], [nodes[2], nodes[4]],
    [nodes[3], nodes[5]], [nodes[4], nodes[5]],
    [nodes[1], nodes[4]], [nodes[0], nodes[6]],
    [nodes[2], nodes[7]], [nodes[5], nodes[7]]
  ];

  return (
    <group ref={groupRef}>
      {nodes.map((pos, i) => (
        <BlockchainNode key={i} position={pos} size={i === 0 ? 0.3 : 0.15} />
      ))}
      
      {connections.map((conn, i) => (
        <group key={i}>
          <Line 
            points={[conn[0], conn[1]]}
            color="#3b82f6"
            lineWidth={0.5}
            transparent
            opacity={0.15}
          />
          <DataPulse start={conn[0] as [number, number, number]} end={conn[1] as [number, number, number]} delay={i * 0.5} />
        </group>
      ))}
      
      <Sphere args={[1.5, 64, 64]}>
        <MeshDistortMaterial 
          color="#1d4ed8" 
          speed={2} 
          distort={0.4} 
          transparent 
          opacity={0.05}
          roughness={0}
        />
      </Sphere>
      
      <Sphere args={[0.35, 32, 32]}>
        <meshStandardMaterial color="#fff" emissive="#3b82f6" emissiveIntensity={10} />
      </Sphere>
    </group>
  );
}

export const Hero3D = () => {
  return (
    <div className="h-[500px] w-full md:w-[650px] cursor-grab active:cursor-grabbing">
      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 7]} fov={40} />
        <fog attach="fog" args={['#030303', 8, 15]} />
        <ambientLight intensity={0.1} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#3b82f6" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#9333ea" />
        
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        
        <BlockchainChain />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
    </div>
  );
};
