import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Lab4 from "../components/Lab_practica4"; // Componente con lil-gui

const Practica4 = () => {
  return (
    <Canvas
      shadows
      camera={{ position: [10, 5, 10], fov: 45 }}
      style={{ width: "100vw", height: "100vh" }}
    >
      <Lab4 />
      <OrbitControls />
    </Canvas>
  );
};

export default Practica4;
