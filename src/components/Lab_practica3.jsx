import React from "react";

const Lab3 = () => {
  return (
    <>
      {/* Suelo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="lightgray" />
      </mesh>

      {/* Esfera estática al nivel del suelo */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshStandardMaterial color="orange" />
      </mesh>
    </>
  );
};

export default Lab3;
