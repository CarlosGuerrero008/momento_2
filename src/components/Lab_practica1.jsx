import { Canvas, useLoader } from "@react-three/fiber";
import React, { useRef, useEffect } from "react";
import { TextureLoader } from "three";

const Lab1 = () => {
  const textura4 = useLoader(TextureLoader, "/assets/textura4.png");
  const textura5 = useLoader(TextureLoader, "/assets/textura5.png");

  const dodecaRef = useRef();
  const octaRef = useRef();
  const sphereRef = useRef();

  useEffect(() => {
    let animationFrameId;

    const animate = () => {
      if (dodecaRef.current) {
        dodecaRef.current.rotation.x += 0.02;
        dodecaRef.current.rotation.y += 0.01;
      }
      if (octaRef.current) {
        octaRef.current.rotation.y += 0.01;
      }
      if (sphereRef.current) {
        sphereRef.current.rotation.x += 0.015;
        sphereRef.current.rotation.y += 0.02;
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <>
      {/* Iluminación */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />

      {/* Suelo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="lightgray" />
      </mesh>

      {/* Figura 1: Dodecaedro */}
      <group rotation={[8 * Math.PI / 180, 0, 0]}>
        <mesh ref={dodecaRef} position={[-2, 2, 0]} castShadow>
          <dodecahedronGeometry args={[1.5, 0]} />
          <meshStandardMaterial map={textura5} />
        </mesh>
      </group>

      {/* Figura 2: Octaedro */}
      <group rotation={[10 * Math.PI / 180, 0, 0]}>
        <mesh ref={octaRef} position={[2, 2, 0]} castShadow>
          <octahedronGeometry args={[1.5, 0]} />
          <meshStandardMaterial
            map={textura4}
            metalness={1}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Figura 3: Esfera */}
      <group rotation={[15 * Math.PI / 180, 0, 0]}>
        <mesh ref={sphereRef} position={[6, 2, 0]} castShadow>
          <sphereGeometry args={[1.5, 32, 32]} />
          <meshStandardMaterial map={textura5} />
        </mesh>
      </group>
    </>
  );
};

export default Lab1;
