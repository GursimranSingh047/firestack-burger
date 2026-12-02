import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import * as G from "./geometry";

// base y, explode offset, extra spin, damping speed, float amount
const STACK = {
  bottom: [0, -1.3, -0.18, 3.0, 0.2],
  sauce: [0.42, -0.78, 0.3, 2.3, 1],
  patty: [0.47, -0.38, -0.12, 3.6, 0.3],
  cheese: [0.9, 0.12, 0.2, 2.7, 0.5],
  tomato: [0.95, 0.6, -0.25, 2.5, 0.8],
  lettuce: [1.1, 1.02, 0.35, 2.8, 0.7],
  top: [1.16, 1.72, 0.22, 3.3, 0.3],
};
const KEYS = Object.keys(STACK);

const useBurgerAssets = () => {
  const a = useMemo(() => {
    const noise = G.noiseTexture();
    return {
      noise,
      geo: {
        top: G.topBunGeo(), bottom: G.bottomBunGeo(), patty: G.pattyGeo(), cheese: G.cheeseGeo(),
        lettuce: G.lettuceGeo(), lettuce2: G.lettuceGeo(1.76, 1.3),
        tomato: new THREE.CylinderGeometry(0.74, 0.74, 0.13, 40),
        sauce: new THREE.CylinderGeometry(1.56, 1.6, 0.07, 56),
        drip: new THREE.CapsuleGeometry(0.06, 0.16, 4, 8),
        seed: new THREE.SphereGeometry(1, 8, 6),
        hit: new THREE.CylinderGeometry(2, 2, 2.6, 16),
      },
      mat: {
        top: new THREE.MeshPhysicalMaterial({ color: "#c27a36", roughness: 0.5, clearcoat: 0.45, clearcoatRoughness: 0.4, bumpMap: noise, bumpScale: 0.6 }),
        bottom: new THREE.MeshPhysicalMaterial({ color: "#d69a5c", roughness: 0.65, clearcoat: 0.3, bumpMap: noise, bumpScale: 0.6 }),
        patty: new THREE.MeshStandardMaterial({ color: "#5a2f19", roughness: 0.78, bumpMap: noise, bumpScale: 3 }),
        cheese: new THREE.MeshPhysicalMaterial({ color: "#f3a21f", roughness: 0.32, clearcoat: 0.4, emissive: "#5a2a00", emissiveIntensity: 0.15 }),
        tomato: new THREE.MeshPhysicalMaterial({ color: "#cf2a1c", roughness: 0.25, clearcoat: 0.9, clearcoatRoughness: 0.1 }),
        lettuce: new THREE.MeshStandardMaterial({ color: "#74c043", roughness: 0.5, side: THREE.DoubleSide }),
        lettuce2: new THREE.MeshStandardMaterial({ color: "#4f9a2a", roughness: 0.55, side: THREE.DoubleSide }),
        sauce: new THREE.MeshPhysicalMaterial({ color: "#e5702a", roughness: 0.15, clearcoat: 1 }),
        seed: new THREE.MeshStandardMaterial({ color: "#f3e2b8", roughness: 0.6 }),
        hit: new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }),
        crumb: new THREE.PointsMaterial({ color: "#e3a35e", size: 0.05, transparent: true, opacity: 0, depthWrite: false }),
      },
      seeds: G.seedMatrices(),
      crumbs: G.crumbPositions(),
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(a.geo).forEach((g) => g.dispose());
      Object.values(a.mat).forEach((m) => m.dispose());
      a.noise.dispose();
    };
  }, [a]);
  return a;
};

export const ProceduralBurger = ({ explodeRef, handlers }) => {
  const { geo, mat, seeds, crumbs } = useBurgerAssets();
  const refs = useRef({});
  const prog = useRef(Object.fromEntries(KEYS.map((k) => [k, 0])));
  const seedRef = useRef();
  const crumbRef = useRef();
  const hitRef = useRef();

  useEffect(() => {
    const m = seedRef.current;
    if (!m) return;
    seeds.forEach((mx, i) => m.setMatrixAt(i, mx));
    m.instanceMatrix.needsUpdate = true;
  }, [seeds]);

  useFrame((state, dt) => {
    const target = explodeRef.current;
    const t = state.clock.elapsedTime;
    KEYS.forEach((k, i) => {
      const [y, ex, spin, speed, fl] = STACK[k];
      const p = (prog.current[k] = THREE.MathUtils.damp(prog.current[k], target, speed, dt));
      const g = refs.current[k];
      if (!g) return;
      g.position.y = y + ex * p + Math.sin(t * 0.9 + i * 1.3) * 0.06 * fl * p;
      g.rotation.y = spin * p;
      g.rotation.x = (i % 2 ? 1 : -1) * 0.07 * p;
      if (k === "cheese") g.scale.set(1 + p * 0.06, 1 + p * 0.55, 1 + p * 0.06);
      if (k === "tomato") g.children.forEach((c, j) => {
        const a = (j / 3) * Math.PI * 2;
        c.position.set(Math.cos(a) * (0.72 + p * 0.38), 0.065, Math.sin(a) * (0.72 + p * 0.38));
      });
    });
    const avg = prog.current.top;
    if (crumbRef.current) {
      mat.crumb.opacity = avg * 0.85;
      crumbRef.current.rotation.y += dt * 0.08;
      crumbRef.current.visible = avg > 0.02;
    }
    if (hitRef.current) hitRef.current.scale.y = 1 + avg * 1.3;
  });

  const set = (k) => (el) => (refs.current[k] = el);

  return (
    <group position={[0, -1.05, 0]} {...handlers}>
      <mesh ref={hitRef} geometry={geo.hit} material={mat.hit} position={[0, 1.05, 0]} />
      <group ref={set("bottom")}><mesh geometry={geo.bottom} material={mat.bottom} castShadow /></group>
      <group ref={set("sauce")}>
        <mesh geometry={geo.sauce} material={mat.sauce} position={[0, 0.035, 0]} />
        {[0.3, 1.4, 2.5, 3.7, 4.6, 5.6].map((a) => (
          <mesh key={a} geometry={geo.drip} material={mat.sauce} position={[Math.cos(a) * 1.55, -0.08, Math.sin(a) * 1.55]} />
        ))}
      </group>
      <group ref={set("patty")}><mesh geometry={geo.patty} material={mat.patty} position={[0, 0.21, 0]} castShadow /></group>
      <group ref={set("cheese")}><mesh geometry={geo.cheese} material={mat.cheese} /></group>
      <group ref={set("tomato")}>
        {[0, 1, 2].map((j) => <mesh key={j} geometry={geo.tomato} material={mat.tomato} />)}
      </group>
      <group ref={set("lettuce")}>
        <mesh geometry={geo.lettuce} material={mat.lettuce} />
        <mesh geometry={geo.lettuce2} material={mat.lettuce2} position={[0, -0.03, 0]} rotation={[0, 0.7, 0]} />
      </group>
      <group ref={set("top")}>
        <mesh geometry={geo.top} material={mat.top} castShadow />
        <instancedMesh ref={seedRef} args={[geo.seed, mat.seed, seeds.length]} />
      </group>
      <points ref={crumbRef} material={mat.crumb} position={[0, 1.05, 0]}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[crumbs, 3]} />
        </bufferGeometry>
      </points>
    </group>
  );
};
