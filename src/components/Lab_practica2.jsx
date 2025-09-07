import { Canvas } from "@react-three/fiber";
import React, { useRef, useEffect } from "react";
import { RectAreaLightHelper } from "three/examples/jsm/helpers/RectAreaLightHelper";
import * as THREE from "three";

const Lab1 = () => {
  const cubeRefs = useRef([]);

  useEffect(() => {
    let animationFrameId;

    const animate = () => {
      cubeRefs.current.forEach((cube) => {
        if (cube) {
          cube.rotation.x += 0.01;
          cube.rotation.y += 0.01;
        }
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <>
      {/* Suelo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="lightgray" />
      </mesh>

      {/* Grupo 1: rotación con Ambient, Directional y Hemisphere */}
      <group rotation={[0, Math.PI / 4, 0]}>
        {/* Luces para grupo 1 */}
        <ambientLight intensity={0.3} color={"#ffffff"} />
        <directionalLight
          position={[5, 10, 5]}
          intensity={0.8}
          color={"#ffcc88"}
          castShadow
        />
        <hemisphereLight
          skyColor={"#87ceeb"}
          groundColor={"#444444"}
          intensity={0.6}
        />

        {[...Array(3)].map((_, i) => (
          <mesh
            key={`rot-${i}`}
            ref={(el) => (cubeRefs.current[i] = el)}
            position={[i * 3 - 3, 1.5, 0]}
            castShadow
          >
            <boxGeometry args={[1.5, 1.5, 1.5]} />
            <meshStandardMaterial color="skyblue" />
          </mesh>
        ))}
      </group>

      {/* Grupo 2: escala con PointLight */}
      <group scale={[1.5, 1.5, 1.5]}>
        {/* Luz puntual */}
        <pointLight
          position={[0, 5, -5]}
          intensity={1.2}
          color={"#ff6666"}
          distance={20}
          decay={2}
          castShadow
        />

        {[...Array(3)].map((_, i) => (
          <mesh
            key={`scale-${i}`}
            ref={(el) => (cubeRefs.current[3 + i] = el)}
            position={[i * 3 - 3, 1.5, -5]}
            castShadow
          >
            <boxGeometry args={[1.5, 1.5, 1.5]} />
            <meshStandardMaterial color="lightgreen" />
          </mesh>
        ))}
      </group>

      {/* Grupo 3: posición con SpotLight + RectAreaLight */}
      <group position={[0, 2, 0]}>
        {/* Luz spot */}
        <spotLight
          position={[5, 10, 5]}
          angle={Math.PI / 6}
          intensity={1}
          penumbra={0.3}
          color={"#66ccff"}
          castShadow
        />
        {/* RectAreaLight */}
        <rectAreaLight
          position={[-5, 5, 5]}
          width={5}
          height={5}
          intensity={3}
          color={"#ffff99"}
          lookAt={[0, 0, 0]}
        />

        {[...Array(3)].map((_, i) => (
          <mesh
            key={`pos-${i}`}
            ref={(el) => (cubeRefs.current[6 + i] = el)}
            position={[i * 3 - 3, 1.5, 5]}
            castShadow
          >
            <boxGeometry args={[1.5, 1.5, 1.5]} />
            <meshStandardMaterial color="orange" />
          </mesh>
        ))}
      </group>
    </>
  );
};

export default Lab1;
