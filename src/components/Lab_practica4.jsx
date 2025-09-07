import React, { useRef, useEffect } from "react";
import { GUI } from "lil-gui";

const Lab4 = () => {
  const ambientRef = useRef();
  const pointRef = useRef();

  useEffect(() => {
    const gui = new GUI();
    const ambientLight = ambientRef.current;
    const pointLight = pointRef.current;

    if (ambientLight) {
      // Intensidad de la luz ambiental
      gui.add(ambientLight, "intensity", 0, 3, 0.1).name("Ambient Intensity");

      // Color de la luz ambiental: rojo, verde, azul, blanco
      gui.addColor({ color: ambientLight.color.getHex() }, "color")
        .name("Ambient Color")
        .onChange((value) => ambientLight.color.set(value));
    }

    if (pointLight) {
      // Intensidad de la luz puntual
      gui.add(pointLight, "intensity", 0, 5, 0.1).name("Point Intensity");
    }

    return () => gui.destroy();
  }, []);

  return (
    <>
      {/* Luces */}
      <ambientLight ref={ambientRef} intensity={1} color="white" />
      <pointLight ref={pointRef} position={[5, 5, 5]} intensity={1} castShadow />

      {/* Suelo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="lightgray" />
      </mesh>
    </>
  );
};

export default Lab4;
