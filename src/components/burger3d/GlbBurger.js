import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

// Drop-in .glb: top-level children are treated as layers, sorted bottom → top
export const GlbBurger = ({ url, explodeRef, handlers }) => {
  const { scene } = useGLTF(url);
  const model = useMemo(() => {
    const root = scene.clone(true);
    const box = new THREE.Box3().setFromObject(root);
    const size = box.getSize(new THREE.Vector3());
    const s = 3.3 / Math.max(size.x, size.z);
    root.scale.setScalar(s);
    root.position.y = -box.min.y * s - 1.05;
    const layers = [...root.children].sort((a, b) => a.position.y - b.position.y);
    layers.forEach((c) => (c.userData.baseY = c.position.y));
    return { root, layers, span: size.y };
  }, [scene]);
  const p = useRef(0);

  useFrame((_, dt) => {
    p.current = THREE.MathUtils.damp(p.current, explodeRef.current, 3, dt);
    const n = model.layers.length;
    model.layers.forEach((c, i) => {
      c.position.y = c.userData.baseY + (i / Math.max(1, n - 1) - 0.4) * model.span * 0.9 * p.current;
    });
  });

  return <primitive object={model.root} {...handlers} />;
};
