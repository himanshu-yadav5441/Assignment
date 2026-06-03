
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";

function Scene() {
  const groupRef = useRef();

  // Continuous rotation animation
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.01;
      groupRef.current.rotation.x += 0.005;
    }
  });

  return (
    <group ref={groupRef}>
      {/*  Cube */}
      <mesh position={[-2, 0, 0]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="orange" />
      </mesh>

      {/*  Sphere */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshStandardMaterial color="skyblue" />
      </mesh>

      {/*  Cylinder */}
      <mesh position={[2, 0, 0]}>
        <cylinderGeometry args={[0.6, 0.6, 1.5, 32]} />
        <meshStandardMaterial color="green" />
      </mesh>
    </group>
  );
}

export default function ModelViewer() {
  return (
    <div
      style={{
        width: "250px",
        height: "250px",
        border: "2px solid white"
      }}
    >
      <Canvas
        style={{ width: "100%", height: "100%" }}
        camera={{ position: [0, 2, 6], fov: 50 }}
      >
        {/*  Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />

        {/*  3D Scene */}
        <Scene />
      </Canvas>
    </div>
  );
}