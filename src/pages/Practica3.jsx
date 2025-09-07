import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import Lab3 from "../components/Lab_practica3";

const Practica3 = () => {
  return (
    <Canvas
      className="position-absolute w-100 h-100"
      style={{ position: "fixed", width: "100vw", height: "100vh" }}
      camera={{ position: [10, 5, 10], fov: 40 }}
      shadows
    >
      {/* Luz ambiental */}
      <ambientLight intensity={0.5} color={"white"} />

      {/* Luz direccional */}
      <directionalLight
        position={[5, 10, 5]}
        intensity={1.2}
        color={"yellow"}
        castShadow
      />

      {/* Luz hemisférica */}
      <hemisphereLight
        skyColor={"skyblue"}
        groundColor={"darkgreen"}
        intensity={0.7}
      />

      {/* Luz puntual */}
      <pointLight
        position={[0, 6, 0]}
        intensity={1.5}
        color={"red"}
        castShadow
      />

      {/* Luz spot */}
      <spotLight
        position={[-5, 12, 5]}
        angle={0.4}
        intensity={2}
        color={"blue"}
        castShadow
      />

      {/* Luz rectangular */}
      <rectAreaLight
        width={5}
        height={5}
        position={[5, 5, -5]}
        intensity={2}
        color={"white"}
      />

      <Environment preset="city" />
      <Lab3 />
      <OrbitControls enableRotate={true} />
    </Canvas>
  );
};

export default Practica3;
