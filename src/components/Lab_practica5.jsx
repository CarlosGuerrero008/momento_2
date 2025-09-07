import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const Lab5 = ({ materialType = "standard", materialProps = {} }) => {
  const sphereRef = useRef();
  const cubeRef = useRef();

  // Rotación ligera para observar mejor reflejos y sombras
  useFrame(() => {
    if (sphereRef.current) {
      sphereRef.current.rotation.y += 0.01;
    }
    if (cubeRef.current) {
      cubeRef.current.rotation.y += 0.01;
    }
  });

  // Selección dinámica de material
  const getMaterial = () => {
    switch (materialType) {
      case "phong":
        return <meshPhongMaterial {...materialProps} />;
      case "lambert":
        return <meshLambertMaterial {...materialProps} />;
      default:
        return <meshStandardMaterial {...materialProps} />;
    }
  };

  return (
    <>
      {/* Suelo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="lightgray" />
      </mesh>

      {/* Esfera */}
      <mesh ref={sphereRef} position={[-2, 1.5, 0]} castShadow>
        <sphereGeometry args={[1.5, 32, 32]} />
        {getMaterial()}
      </mesh>

      {/* Cubo */}
      <mesh ref={cubeRef} position={[3, 1.5, 0]} castShadow>
        <boxGeometry args={[2, 2, 2]} />
        {getMaterial()}
      </mesh>
    </>
  );
};

export default Lab5;
