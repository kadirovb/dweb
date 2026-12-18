import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Sparkles } from "@react-three/drei";
import ParticleShape from "./ParticleShape.jsx";
import React from "react";

function SceneContents({ shape, count, color, paused, controlsRef }) {
  return (
    <>
      <color attach="background" args={["#050711"]} />
      <fog attach="fog" args={["#050711", 8, 18]} />
      <ambientLight intensity={0.45} />
      <pointLight position={[4, 4, 5]} intensity={22} color="#8db5ff" />
      <pointLight position={[-4, -2, 3]} intensity={15} color="#bd83ff" />
      <pointLight position={[0, 3, -4]} intensity={9} color="#5ce8ed" />
      <Stars radius={60} depth={45} count={1500} factor={2.1} saturation={0.25} fade speed={0.22} />
      <Sparkles count={95} scale={[8, 5, 5]} size={2.2} speed={0.18} opacity={0.42} color="#9cbaff" />
      <ParticleShape shape={shape} count={count} color={color} paused={paused} />
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enablePan={false}
        minDistance={4.3}
        maxDistance={12}
        minPolarAngle={Math.PI * 0.18}
        maxPolarAngle={Math.PI * 0.82}
        rotateSpeed={0.58}
        zoomSpeed={0.7}
        dampingFactor={0.06}
        enableDamping
      />
    </>
  );
}

export default function ParticleScene(props) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.12, 7.2], fov: 43, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      performance={{ min: 0.6 }}
      onCreated={({ gl }) => {
        gl.setClearColor("#050711", 1);
        gl.toneMappingExposure = 1.12;
      }}
    >
      <Suspense fallback={null}>
        <SceneContents {...props} />
      </Suspense>
    </Canvas>
  );
}