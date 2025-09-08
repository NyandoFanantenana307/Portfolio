import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll } from 'framer-motion';
import { Mesh } from 'three';

interface FloatingCubeProps {
  scrollYProgress: number;
}

const FloatingCube: React.FC<FloatingCubeProps> = ({ scrollYProgress }) => {
  const meshRef = useRef<Mesh>(null);

  useFrame(() => {
    if (!meshRef.current) return;
    
    meshRef.current.rotation.x = scrollYProgress * Math.PI * 2;
    meshRef.current.rotation.y = scrollYProgress * Math.PI * 2;
    meshRef.current.position.y = Math.sin(scrollYProgress * Math.PI * 2) * 2;
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color="#8b5cf6"
        metalness={0.7}
        roughness={0.2}
      />
    </mesh>
  );
};

export default FloatingCube;