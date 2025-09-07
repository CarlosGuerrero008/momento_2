import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Lab5 from "../components/Lab_practica5";

const Practica5 = () => {
  const [materialType, setMaterialType] = useState("standard");
  const [metalness, setMetalness] = useState(0.5);
  const [roughness, setRoughness] = useState(0.5);

  return (
    <>
      {/* Controles básicos abajo a la izquierda */}
      <div
        style={{
          position: "absolute",
          bottom: 20,
          left: 20,
          zIndex: 10,
          background: "rgba(0,0,0,0.6)",
          padding: "10px",
          borderRadius: "8px",
          color: "white",
        }}
      >
        <button onClick={() => setMaterialType("standard")}>MeshStandard</button>
        <button onClick={() => setMaterialType("phong")}>MeshPhong</button>
        <button onClick={() => setMaterialType("lambert")}>MeshLambert</button>
        <br />
        <label>Metalness</label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={metalness}
          onChange={(e) => setMetalness(parseFloat(e.target.value))}
        />
        <label>Roughness</label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={roughness}
          onChange={(e) => setRoughness(parseFloat(e.target.value))}
        />
      </div>

      <Canvas
        shadows
        camera={{ position: [10, 8, 10], fov: 45 }}
        style={{ width: "100vw", height: "100vh" }}
      >
        {/* Luces */}
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 10, 5]} intensity={1} castShadow />
        <pointLight position={[-5, 5, 0]} intensity={0.8} color="red" />
        <spotLight
          position={[0, 12, 10]}
          angle={0.4}
          intensity={1.2}
          color="blue"
          castShadow
        />

        {/* Objetos */}
        <Lab5
          materialType={materialType}
          materialProps={{ color: "orange", metalness, roughness }}
        />

        <OrbitControls />
      </Canvas>
    </>
  );
};

export default Practica5;
