import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import React from "react";
const TAU = Math.PI * 2;
const rand = (min, max) => min + Math.random() * (max - min);
const pick = (items) => items[Math.floor(Math.random() * items.length)];

function spherePoint(radius = 1) {
  const y = rand(-1, 1);
  const a = rand(0, TAU);
  const r = Math.sqrt(1 - y * y) * radius;
  return [Math.cos(a) * r, y * radius, Math.sin(a) * r];
}

function randomColor(base, variation = 0.12) {
  const c = new THREE.Color(base);
  const hsl = {};
  c.getHSL(hsl);
  c.setHSL(
    (hsl.h + rand(-variation, variation) + 1) % 1,
    THREE.MathUtils.clamp(hsl.s + rand(-0.08, 0.08), 0.35, 1),
    THREE.MathUtils.clamp(hsl.l + rand(-0.16, 0.18), 0.38, 0.88)
  );
  return c;
}

function samplePoint(shape, baseColor) {
  let x = 0, y = 0, z = 0;
  let color = randomColor(baseColor);

  if (shape === "tree") {
    const tier = Math.floor(Math.random() * 4);
    const tierTop = 1.95 - tier * 0.91;
    const tierBottom = tierTop - 1.15;
    const v = Math.random();
    const angle = rand(0, TAU);
    const radiusAtY = 0.08 + (1 - v) * (0.48 + tier * 0.16);
    const radius = radiusAtY * Math.sqrt(Math.random());
    x = Math.cos(angle) * radius;
    z = Math.sin(angle) * radius;
    y = tierBottom + v * (tierTop - tierBottom);
    if (Math.random() < 0.055) {
      const ornament = pick(["#ffe08a", "#ff75ae", "#8be8ff", "#ffffff"]);
      color = new THREE.Color(ornament);
      const a = rand(0, TAU), r = rand(0.25, 1.1);
      x = Math.cos(a) * r; z = Math.sin(a) * r;
      y = rand(-1.45, 1.65);
    }
    if (Math.random() < 0.025) { x *= 0.1; z *= 0.1; y = rand(2.05, 2.28); color = new THREE.Color("#ffe9a8"); }
  } else if (shape === "heart") {
    const a = rand(0, TAU);
    const fill = Math.sqrt(Math.random());
    const hx = 16 * Math.pow(Math.sin(a), 3);
    const hy = 13 * Math.cos(a) - 5 * Math.cos(2*a) - 2 * Math.cos(3*a) - Math.cos(4*a);
    x = hx * 0.105 * fill;
    y = hy * 0.105 * fill;
    z = rand(-0.42, 0.42) * (0.35 + fill * 0.65);
  } else if (shape === "butterfly") {
    const side = Math.random() < 0.5 ? -1 : 1;
    const t = rand(0, 1);
    const wingType = Math.random() < 0.5 ? 0 : 1;
    const a = rand(0, TAU);
    const lobe = wingType === 0 ? 1.7 : 1.05;
    const radius = Math.sqrt(Math.random());
    const wingX = (0.18 + lobe * Math.sin(a) ** 2) * radius;
    const wingY = (wingType === 0 ? 1.05 : 0.78) * Math.cos(a) * radius;
    x = side * (0.12 + wingX);
    y = wingY + (wingType === 0 ? 0.48 : -0.52);
    z = rand(-0.18, 0.18) + Math.sin(a) * 0.08;
    if (Math.random() < 0.13) { x = rand(-0.1, 0.1); y = rand(-0.85, 0.9); z = rand(-0.12, 0.12); }
    color = randomColor(pick(["#70e7ff", "#a68bff", "#ff79cf", "#ffd36d"]), 0.08);
  } else if (shape === "rose") {
    const petalLayer = Math.floor(rand(0, 5));
    const angle = rand(0, TAU);
    const radial = Math.sqrt(Math.random());
    const layerRadius = [0.32, 0.57, 0.82, 1.02, 1.13][petalLayer];
    const petalWave = Math.cos(angle * 5 + petalLayer * 0.8);
    const r = layerRadius * (0.28 + 0.72 * radial) * (0.88 + 0.16 * petalWave);
    x = Math.cos(angle) * r;
    z = Math.sin(angle) * r;
    y = 0.24 + Math.sin(radial * Math.PI) * 0.2 - petalLayer * 0.035 + rand(-0.06, 0.06);
    if (Math.random() < 0.22) {
      const stemT = Math.random();
      x = rand(-0.055, 0.055); z = rand(-0.055, 0.055); y = -1.75 + stemT * 1.85;
      color = randomColor("#35cf83", 0.05);
    } else if (Math.random() < 0.12) {
      x = rand(-0.65, 0.65); y = rand(-1.25, -0.65); z = rand(-0.18, 0.18);
      color = randomColor("#3fda8c", 0.06);
    } else color = randomColor(pick(["#ff477e", "#ff6b9e", "#e93e72", "#ff9ebc"]), 0.06);
  } else if (shape === "moon") {
    // Sample a thick crescent by rejecting points inside the offset inner disk.
    let tries = 0;
    do {
      x = rand(-1.35, 1.35);
      y = rand(-1.35, 1.35);
      tries++;
    } while (tries < 40 && (x*x + y*y > 1.72 || ((x - 0.58) ** 2 + y*y < 1.48)));
    z = rand(-0.22, 0.22);
    color = randomColor("#ffd978", 0.035);
  } else if (shape === "star") {
    const a = rand(0, TAU);
    const sector = ((a + Math.PI / 2) % (TAU / 5)) / (TAU / 5);
    const edge = sector < 0.5 ? 1.72 : 0.72;
    const radius = Math.sqrt(Math.random()) * edge;
    x = Math.cos(a) * radius;
    y = Math.sin(a) * radius;
    z = rand(-0.24, 0.24) * (1 - radius / 2);
    color = randomColor("#ffd56f", 0.04);
  } else if (shape === "gift") {
    const face = Math.floor(Math.random() * 6);
    const u = rand(-1, 1), v = rand(-1, 1), d = 1.05;
    if (face === 0) [x,y,z] = [d,u,v];
    if (face === 1) [x,y,z] = [-d,u,v];
    if (face === 2) [x,y,z] = [u,d,v];
    if (face === 3) [x,y,z] = [u,-d,v];
    if (face === 4) [x,y,z] = [u,v,d];
    if (face === 5) [x,y,z] = [u,v,-d];
    const ribbon = Math.abs(x) < 0.105 || Math.abs(z) < 0.105 || (y > 0.96 && Math.abs(x) < 0.4);
    color = randomColor(ribbon ? "#ffe08b" : "#ff547e", 0.06);
  } else if (shape === "diamond") {
    // Octahedron volume sampling: normalize an L1-distributed point.
    let px = rand(-1,1), py = rand(-1,1), pz = rand(-1,1);
    const sum = Math.abs(px) + Math.abs(py) + Math.abs(pz);
    const scale = 1.72 / Math.max(sum, 0.001) * Math.cbrt(Math.random());
    x = px * scale;
    y = py * scale * 1.25;
    z = pz * scale;
    color = randomColor(pick(["#6deaff", "#8bbdff", "#c2f6ff", "#9d9bff"]), 0.06);
  } else if (shape === "planet") {
    if (Math.random() < 0.68) {
      [x,y,z] = spherePoint(0.92);
      color = randomColor(pick(["#5c9bff", "#65d7e8", "#8b83f7", "#e0a66d"]), 0.08);
    } else {
      const a = rand(0, TAU);
      const r = rand(1.12, 1.85);
      x = Math.cos(a) * r;
      y = Math.sin(a) * r * 0.23;
      z = Math.sin(a) * r * 0.46;
      color = randomColor("#d6b27a", 0.07);
    }
  }

  return [x, y, z, color.r, color.g, color.b];
}

function createShapeData(shape, count, color) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const p = samplePoint(shape, color);
    const k = i * 3;
    positions[k] = p[0]; positions[k+1] = p[1]; positions[k+2] = p[2];
    colors[k] = p[3]; colors[k+1] = p[4]; colors[k+2] = p[5];
  }
  return { positions, colors };
}

export default function ParticleShape({ shape, count, color, paused }) {
  const pointsRef = useRef(null);
  const glowRef = useRef(null);
  const currentPositions = useRef(null);
  const targetPositions = useRef(null);
  const currentColors = useRef(null);
  const targetColors = useRef(null);
  const initialized = useRef(false);

  const data = useMemo(() => createShapeData(shape, count, color), [shape, count, color]);

  useEffect(() => {
    const geometry = pointsRef.current?.geometry;
    const glowGeometry = glowRef.current?.geometry;
    if (!geometry || !glowGeometry) return;

    if (!initialized.current || !currentPositions.current || currentPositions.current.length !== data.positions.length) {
      currentPositions.current = data.positions.slice();
      currentColors.current = data.colors.slice();
      targetPositions.current = data.positions;
      targetColors.current = data.colors;
      geometry.setAttribute("position", new THREE.BufferAttribute(currentPositions.current, 3).setUsage(THREE.DynamicDrawUsage));
      geometry.setAttribute("color", new THREE.BufferAttribute(currentColors.current, 3).setUsage(THREE.DynamicDrawUsage));
      glowGeometry.setAttribute("position", new THREE.BufferAttribute(currentPositions.current, 3));
      glowGeometry.setAttribute("color", new THREE.BufferAttribute(currentColors.current, 3));
      initialized.current = true;
    } else {
      targetPositions.current = data.positions;
      targetColors.current = data.colors;
    }
    geometry.computeBoundingSphere();
    glowGeometry.computeBoundingSphere();
  }, [data]);

  useFrame((state, delta) => {
    if (paused || !initialized.current || !pointsRef.current) return;
    const p = currentPositions.current;
    const c = currentColors.current;
    const tp = targetPositions.current;
    const tc = targetColors.current;
    if (!p || !tp || !c || !tc) return;

    const ease = 1 - Math.pow(0.0008, Math.min(delta, 0.05));
    for (let i = 0; i < p.length; i++) {
      p[i] += (tp[i] - p[i]) * ease;
      c[i] += (tc[i] - c[i]) * ease;
    }
    const geometry = pointsRef.current.geometry;
    geometry.attributes.position.needsUpdate = true;
    geometry.attributes.color.needsUpdate = true;
    if (glowRef.current) {
      glowRef.current.geometry.attributes.position.needsUpdate = true;
      glowRef.current.geometry.attributes.color.needsUpdate = true;
    }

    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y += delta * 0.13;
    pointsRef.current.rotation.x = Math.sin(t * 0.32) * 0.045;
    if (glowRef.current) {
      glowRef.current.rotation.copy(pointsRef.current.rotation);
    }
  });

  return (
    <group>
      <points ref={glowRef} frustumCulled={false}>
        <bufferGeometry />
        <pointsMaterial
          size={0.075}
          vertexColors
          transparent
          opacity={0.12}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <points ref={pointsRef} frustumCulled={false}>
        <bufferGeometry />
        <pointsMaterial
          size={0.027}
          vertexColors
          transparent
          opacity={0.98}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}