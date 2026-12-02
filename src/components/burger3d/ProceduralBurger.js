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

const LAYER_MATS = {
  bottom: ["bottom"],
  sauce: ["sauce"],
  patty: ["patty"],
  cheese: ["cheese"],
  tomato: ["tomato"],
  lettuce: ["lettuce", "lettuce2"],
  top: ["top", "seed"],
};

const HIGHLIGHT_EMISSIVE = new THREE.Color("#ff6a00");

const useBurgerAssets = () => {
  const a = useMemo(() => {
    const noise = G.noiseTexture();
    const mat = {
      top: new THREE.MeshPhysicalMaterial({ color: "#c87932", roughness: 0.36, clearcoat: 0.78, clearcoatRoughness: 0.22, envMapIntensity: 1.35, bumpMap: noise, bumpScale: 0.55 }),
      bottom: new THREE.MeshPhysicalMaterial({ color: "#d69454", roughness: 0.52, clearcoat: 0.42, clearcoatRoughness: 0.32, envMapIntensity: 1.15, bumpMap: noise, bumpScale: 0.55 }),
      patty: new THREE.MeshStandardMaterial({ color: "#4a2412", roughness: 0.68, metalness: 0.08, envMapIntensity: 1.1, bumpMap: noise, bumpScale: 3.2 }),
      cheese: new THREE.MeshPhysicalMaterial({ color: "#f5a623", roughness: 0.24, clearcoat: 0.55, clearcoatRoughness: 0.18, emissive: "#6b2e00", emissiveIntensity: 0.22, envMapIntensity: 1.3 }),
      tomato: new THREE.MeshPhysicalMaterial({ color: "#cf2a1c", roughness: 0.22, clearcoat: 0.92, clearcoatRoughness: 0.08, envMapIntensity: 1.25 }),
      lettuce: new THREE.MeshStandardMaterial({ color: "#74c043", roughness: 0.48, envMapIntensity: 1.05, side: THREE.DoubleSide }),
      lettuce2: new THREE.MeshStandardMaterial({ color: "#4f9a2a", roughness: 0.52, envMapIntensity: 1.0, side: THREE.DoubleSide }),
      sauce: new THREE.MeshPhysicalMaterial({ color: "#e8641b", roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.4 }),
      seed: new THREE.MeshStandardMaterial({ color: "#f3e2b8", roughness: 0.55 }),
      crumb: new THREE.PointsMaterial({ color: "#e3a35e", size: 0.048, transparent: true, opacity: 0, depthWrite: false }),
    };

    const base = {};
    Object.entries(mat).forEach(([k, m]) => {
      if (k === "crumb") return;
      base[k] = {
        color: m.color.clone(),
        emissive: m.emissive ? m.emissive.clone() : new THREE.Color(0x000000),
        emissiveIntensity: m.emissiveIntensity ?? 0,
      };
    });

    return {
      noise,
      geo: {
        top: G.topBunGeo(), bottom: G.bottomBunGeo(), patty: G.pattyGeo(), cheese: G.cheeseGeo(),
        lettuce: G.lettuceGeo(), lettuce2: G.lettuceGeo(1.76, 1.3),
        tomato: new THREE.CylinderGeometry(0.74, 0.74, 0.13, 40),
        sauce: new THREE.CylinderGeometry(1.56, 1.6, 0.07, 56),
        drip: new THREE.CapsuleGeometry(0.06, 0.16, 4, 8),
        seed: new THREE.SphereGeometry(1, 8, 6),
      },
      mat,
      base,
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

export const ProceduralBurger = ({ explodeRef, activeLayerRef, handlers }) => {
  const { geo, mat, base, seeds, crumbs } = useBurgerAssets();
  const refs = useRef({});
  const prog = useRef(Object.fromEntries(KEYS.map((k) => [k, 0])));
  const focusProg = useRef(Object.fromEntries(KEYS.map((k) => [k, 0])));
  const dimProg = useRef(Object.fromEntries(KEYS.map((k) => [k, 0])));
  const spreadProg = useRef(Object.fromEntries(KEYS.map((k) => [k, 0])));
  const seedRef = useRef();
  const crumbRef = useRef();

  useEffect(() => {
    const m = seedRef.current;
    if (!m) return;
    seeds.forEach((mx, i) => m.setMatrixAt(i, mx));
    m.instanceMatrix.needsUpdate = true;
  }, [seeds]);

  useFrame((state, dt) => {
    const step = Math.min(dt, 0.08);
    const target = explodeRef.current;
    const activeKey = activeLayerRef?.current ?? null;
    const activeIdx = activeKey ? KEYS.indexOf(activeKey) : -1;
    const t = state.clock.elapsedTime;
    const lerpAlpha = Math.min(1, step * 10);

    KEYS.forEach((k, i) => {
      const [y, ex, spin, speed, fl] = STACK[k];
      const p = (prog.current[k] = THREE.MathUtils.damp(prog.current[k], target, speed, step));
      const f = (focusProg.current[k] = THREE.MathUtils.lerp(focusProg.current[k], activeKey === k ? 1 : 0, lerpAlpha));
      const d = (dimProg.current[k] = THREE.MathUtils.lerp(dimProg.current[k], activeKey && activeKey !== k ? 1 : 0, lerpAlpha));

      let targetSpread = 0;
      if (activeIdx !== -1) {
        if (i === activeIdx) targetSpread = k === "bottom" ? -0.14 : k === "top" ? 0.22 : 0.08;
        else if (i > activeIdx) targetSpread = 0.22;
        else targetSpread = -0.18;
      }
      const sp = (spreadProg.current[k] = THREE.MathUtils.lerp(spreadProg.current[k], targetSpread, lerpAlpha));

      const g = refs.current[k];
      if (!g) return;
      g.position.y = y + ex * p + sp + Math.sin(t * 0.9 + i * 1.3) * 0.06 * fl * p;
      g.position.z = 0.45 * f - 0.16 * d;
      g.rotation.y = spin * p;
      g.rotation.x = (i % 2 ? 1 : -1) * 0.07 * p + 0.06 * f;

      const s = 1 + 0.055 * f - 0.03 * d;
      if (k === "cheese") {
        g.scale.set((1 + p * 0.06) * s, (1 + p * 0.55) * s, (1 + p * 0.06) * s);
      } else {
        g.scale.setScalar(s);
      }

      if (k === "tomato") g.children.forEach((c, j) => {
        const a = (j / 3) * Math.PI * 2;
        c.position.set(Math.cos(a) * (0.72 + p * 0.38), 0.065, Math.sin(a) * (0.72 + p * 0.38));
      });

      LAYER_MATS[k].forEach((mKey) => {
        const m = mat[mKey];
        const b = base[mKey];
        if (!m || !b) return;
        const dimFactor = 1 - 0.62 * d;
        m.color.copy(b.color).multiplyScalar(dimFactor);
        m.emissive.copy(b.emissive).lerp(HIGHLIGHT_EMISSIVE, f * 0.72);
        m.emissiveIntensity = THREE.MathUtils.lerp(b.emissiveIntensity * dimFactor, b.emissiveIntensity + 0.34, f);
      });
    });

    const avg = prog.current.top;
    if (crumbRef.current) {
      mat.crumb.opacity = avg * 0.85 * (activeKey ? 0.55 : 1);
      crumbRef.current.position.y = 1.05 + Math.sin(t * 0.8) * 0.08;
      crumbRef.current.visible = avg > 0.02;
    }
  });

  const set = (k) => (el) => (refs.current[k] = el);

  return (
    <group position={[0, -1.05, 0]} {...handlers}>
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
