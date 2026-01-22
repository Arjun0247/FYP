"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";

function Box() {
  const ref = useRef();

  useFrame(({ mouse }) => {
    ref.current.rotation.x = mouse.y * 1.1;
    ref.current.rotation.y = mouse.x * 1.1;
  });

  return (
    <mesh ref={ref}>
      <boxGeometry args={[2.5, 2.5, 2.5]} />
      <meshStandardMaterial
        color="#22d3ee"
        wireframe
        transparent
        opacity={0.3}
      />
    </mesh>
  );
}

export default function ThreeScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6] }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 5]} />
      <Box />
    </Canvas>
  );
}
