import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { ProceduralBurger } from "./ProceduralBurger";
import { GlbBurger } from "./GlbBurger";
import { BURGER_MODEL_URL } from "@/config/assets";
import { isTouchDevice } from "@/lib/webgl";

const { damp, smoothstep, clamp } = THREE.MathUtils;

const Bits = ({ scroll }) => {
  const items = useMemo(() => {
    const colors = ["#74c043", "#cf2a1c", "#f3e2b8", "#f3a21f", "#b35a1c"];
    return Array.from({ length: 14 }, (_, i) => ({
      x: (((i * 37) % 13) / 13 - 0.5) * 9, y: (((i * 53) % 11) / 11 - 0.5) * 5,
      z: -10 + ((i * 29) % 9) * 0.8, c: colors[i % 5], s: 0.035 + (i % 4) * 0.015, r: i,
    }));
  }, []);
  const ref = useRef();
  useFrame((st, dt) => {
    const p = scroll?.get() ?? 0;
    ref.current?.children.forEach((m, i) => {
      const it = items[i];
      m.position.z = it.z + p * 14;
      m.rotation.x += dt * 0.4;
      m.rotation.y += dt * 0.3;
      m.visible = p > 0.02 && m.position.z < st.camera.position.z - 3;
    });
  });
  return (
    <group ref={ref}>
      {items.map((it) => (
        <mesh key={it.r} position={[it.x, it.y, it.z]} scale={[it.s * 1.6, it.s * 0.5, it.s]}>
          <sphereGeometry args={[1, 10, 8]} />
          <meshStandardMaterial color={it.c} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
};

const Rig = ({ variant, ctrl, explodeTarget, scroll }) => {
  const mover = useRef();
  const spinner = useRef();
  const shadow = useRef();
  const key = useRef();
  const explodeRef = useRef(0);
  const e = useRef(0);
  const { size, camera } = useThree();
  const hero = variant === "hero";

  const handlers = useMemo(() => ({
    onPointerOver: () => { ctrl.current.hover = true; document.body.style.cursor = "grab"; },
    onPointerOut: () => { ctrl.current.hover = false; document.body.style.cursor = ""; },
    onClick: (ev) => { if (ev.delta < 8) ctrl.current.onTap?.(); },
    onDoubleClick: () => ctrl.current.onDouble?.(),
  }), [ctrl]);

  useEffect(() => {
    return () => { document.body.style.cursor = ""; };
  }, []);

  useFrame((state, dt) => {
    const c = ctrl.current;
    const t = state.clock.elapsedTime;
    const p = scroll?.get() ?? 0;
    const w = size.width, aspect = size.width / size.height;
    const mobile = w < 768, tablet = w < 1100;
    const scrollEx = hero ? smoothstep(p, 0.4, 0.8) * 0.42 : 0;
    explodeRef.current = Math.max(explodeTarget.current, scrollEx);
    e.current = damp(e.current, explodeRef.current, 2.6, dt);

    if (!c.dragging) {
      c.vel = damp(c.vel, hero ? 0.28 : 0.18, 1.4, dt);
      c.rot += c.vel * dt;
      c.tilt = damp(c.tilt, 0, 2, dt);
    }
    const s = spinner.current;
    s.rotation.y = damp(s.rotation.y, c.rot + (hero ? p * Math.PI * 0.9 : 0), 8, dt);
    s.rotation.x = damp(s.rotation.x, c.tilt + 0.12 + (hero ? p * 0.15 : 0), 6, dt);

    const base = mobile ? 0.78 : tablet ? 0.88 : 1;
    const sc = base * (c.hover ? 1.06 : 1);
    const m = mover.current;
    m.scale.setScalar(damp(m.scale.x, sc, 5, dt));
    const x = hero ? (mobile ? 0 : THREE.MathUtils.lerp(tablet ? 1.25 : 1.8, tablet ? -1.25 : -1.8, smoothstep(p, 0.25, 0.75))) : 0;
    const y = hero ? (mobile ? 1.15 : 0) : mobile ? -0.2 : -0.75;
    m.position.x = damp(m.position.x, x, 4, dt);
    m.position.y = damp(m.position.y, y + Math.sin(t * 1.1) * (c.hover ? 0.08 : 0.04), 4, dt);
    shadow.current.position.y = -1.1 - e.current * 1.35;
    shadow.current.scale.setScalar(1 + e.current * 0.25);

    const fit = mobile ? (base * 2.15) / (0.2867 * aspect) : Math.max(10.5, 3.6 / (0.2867 * aspect) + 2);
    const camZ = hero ? fit + e.current * 4.2 - p * 0.8 : fit + 2.2 + e.current * 3 - p * 2.6;
    camera.position.z = damp(camera.position.z, camZ, 3, dt);
    camera.position.x = damp(camera.position.x, hero ? Math.sin(p * Math.PI) * 0.5 : 0, 3, dt);
    camera.position.y = damp(camera.position.y, 0.45 + e.current * 0.4, 3, dt);
    camera.lookAt(0, mobile && hero ? 0.6 : 0, 0);
    key.current.intensity = damp(key.current.intensity, c.hover ? 95 : 70, 4, dt);
  });

  return (
    <>
      <ambientLight intensity={0.25} color="#ffd9b0" />
      <spotLight ref={key} position={[4, 6, 5]} angle={0.5} penumbra={0.9} intensity={70} color="#ffb877" />
      <pointLight position={[-4, 1.5, -3]} intensity={30} color="#ff4d1a" />
      <pointLight position={[0, -2, 4]} intensity={5} color="#ffd2a8" />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={2.2} color="#ffcf9a" position={[3, 3, 3]} scale={[4, 2, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#ff6a2b" position={[-4, 1, -2]} scale={[3, 3, 1]} />
        <Lightformer form="ring" intensity={0.8} color="#ffffff" position={[0, 5, 0]} scale={3} />
      </Environment>
      <group ref={mover}>
        <group ref={shadow}>
          <ContactShadows opacity={0.75} scale={9} blur={2.6} far={3.5} resolution={256} color="#000000" />
        </group>
        <group ref={spinner}>
          {BURGER_MODEL_URL ? (
            <GlbBurger url={BURGER_MODEL_URL} explodeRef={explodeRef} handlers={handlers} />
          ) : (
            <ProceduralBurger explodeRef={explodeRef} handlers={handlers} />
          )}
        </group>
      </group>
      {hero && <Bits scroll={scroll} />}
    </>
  );
};

export default function BurgerStage({ variant = "hero", exploded, onToggle, scroll, active = true, testId }) {
  const ctrl = useRef({ rot: -0.4, vel: 0.28, tilt: 0, dragging: false, hover: false });
  const explodeTarget = useRef(exploded ? 1 : 0);
  const drag = useRef(null);
  const lock = useRef(0);
  const touch = useMemo(isTouchDevice, []);

  useEffect(() => {
    explodeTarget.current = exploded ? 1 : 0;
  }, [exploded]);

  useEffect(() => {
    const toggle = () => {
      const now = performance.now();
      if (now - lock.current < 900) return;
      lock.current = now;
      onToggle?.();
    };
    ctrl.current.onTap = () => { if (touch || explodeTarget.current) toggle(); };
    ctrl.current.onDouble = () => { if (!touch && !explodeTarget.current) toggle(); };
  }, [onToggle, touch]);

  const down = (e) => {
    drag.current = { x: e.clientX, y: e.clientY, t: performance.now() };
    ctrl.current.dragging = true;
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    const now = performance.now();
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    const c = ctrl.current;
    c.rot += dx * 0.009;
    c.vel = clamp((dx * 0.009) / Math.max(0.008, (now - d.t) / 1000), -7, 7);
    c.tilt = clamp(c.tilt + dy * 0.003, -0.35, 0.35);
    drag.current = { x: e.clientX, y: e.clientY, t: now };
  };
  const up = () => {
    drag.current = null;
    ctrl.current.dragging = false;
  };

  return (
    <div
      data-testid={testId}
      className="absolute inset-0 select-none"
      style={{ touchAction: "pan-y" }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerLeave={up}
      onPointerCancel={up}
    >
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, touch ? 1.5 : 1.8]}
        camera={{ fov: 32, position: [0, 0.45, 11] }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <Rig variant={variant} ctrl={ctrl} explodeTarget={explodeTarget} scroll={scroll} />
        </Suspense>
      </Canvas>
    </div>
  );
}
