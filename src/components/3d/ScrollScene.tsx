import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { motion, useScroll, useTransform } from 'framer-motion';
import FloatingCube from './FloatingCube';

interface ScrollSceneProps {
  className?: string;
}

const ScrollScene: React.FC<ScrollSceneProps> = ({ className }) => {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 2]);

  return (
    <motion.div
      style={{ scale }}
      className={`h-[400px] w-full ${className}`}
    >
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <FloatingCube scrollYProgress={scrollYProgress.get()} />
        <OrbitControls enableZoom={false} autoRotate />
      </Canvas>
    </motion.div>
  );
};

export default ScrollScene;