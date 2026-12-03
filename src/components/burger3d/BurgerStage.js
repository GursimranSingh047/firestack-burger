import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { ProceduralBurger } from "./ProceduralBurger";
import { GlbBurger } from "./GlbBurger";
import { BURGER_MODEL_URL } from "@/config/assets";
import { isTouchDevice } from "@/lib/webgl";

const { damp, smoothstep, clamp, lerp } = THREE.MathUtils;

const seeded = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);

// Confined strictly to the left side behind the 3D burger during Anatomy
const Bits = ({ scroll }) => {
  const items = useMemo(() => {
    const colors = ["#74c043", "#cf2a1c", "#f3e2b8", "#f3a21f", "#b35a1c"];
    return Array.from({ length: 14 }, (_, i) => ({
      x: -4.4 + (((i * 37) % 13) / 13) * 2.6,
      y: (((i * 53) % 11) / 11 - 0.5) * 4.2,
      z: -9.5 + ((i * 29) % 9) * 0.75,
      c: colors[i % 5],
      s: 0.032 + (i % 4) * 0.013,
      r: i,
    }));
  }, []);
  const ref = useRef();
  useFrame((st, dt) => {
    const step = Math.min(dt, 0.08);
    const p = scroll?.get() ?? 0;
    ref.current?.children.forEach((m, i) => {
      const it = items[i];
      m.position.z = it.z + p * 12;
      m.rotation.x += step * 0.4;
      m.rotation.y += step * 0.3;
      m.visible = p > 0.14 && m.position.z < st.camera.position.z - 4.5;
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

// Soft circular ember sprite generated locally without network fetches
const createEmberTexture = () => {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255, 220, 170, 1)");
  grad.addColorStop(0.28, "rgba(255, 118, 28, 0.92)");
  grad.addColorStop(0.65, "rgba(255, 82, 0, 0.3)");
  grad.addColorStop(1, "rgba(255, 82, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
};

const Embers = ({ variant, scroll }) => {
  const count = 32;
  const pointsRef = useRef();
  const groupRef = useRef();
  const { size } = useThree();
  const hero = variant === "hero";

  const { texture, positions, meta } = useMemo(() => {
    const rnd = seeded(42);
    const pos = new Float32Array(count * 3);
    const m = [];
    for (let i = 0; i < count; i++) {
      const bx = (rnd() - 0.62) * 2.3;
      const by = (rnd() - 0.5) * 5.2;
      const bz = -1.6 - rnd() * 2.4;
      pos.set([bx, by, bz], i * 3);
      m.push({
        bx,
        speed: 0.24 + rnd() * 0.34,
        phase: rnd() * Math.PI * 2,
        amp: 0.07 + rnd() * 0.1,
      });
    }
    return { texture: createEmberTexture(), positions: pos, meta: m };
  }, []);

  useEffect(() => () => texture.dispose(), [texture]);

  useFrame((state, dt) => {
    if (!pointsRef.current || !groupRef.current) return;
    const step = Math.min(dt, 0.08);
    const p = scroll?.get() ?? 0;
    const w = size.width;
    const mobile = w < 768;
    const tablet = w < 1100;
    const targetX = hero
      ? mobile
        ? 0
        : lerp(tablet ? 1.25 : 1.8, tablet ? -1.85 : -2.65, smoothstep(p, 0.12, 0.48))
      : 0;
    groupRef.current.position.x = damp(groupRef.current.position.x, targetX, 14, step);

    const attr = pointsRef.current.geometry.attributes.position;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const item = meta[i];
      let y = attr.getY(i) + item.speed * step;
      if (y > 2.7) y = -2.6;
      const x = item.bx + Math.sin(t * 0.9 + item.phase) * item.amp;
      attr.setXY(i, x, y);
    }
    attr.needsUpdate = true;
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={texture}
          color={new THREE.Color(2.2, 0.92, 0.25)}
          size={0.14}
          sizeAttenuation
          transparent
          opacity={0.78}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </points>
    </group>
  );
};

const Rig = ({ variant, ctrl, explodeTarget, activeLayerRef, pointerRef, reducedMotion, scroll }) => {
  const mover = useRef();
  const spinner = useRef();
  const shadow = useRef();
  const key = useRef();
  const explodeRef = useRef(0);
  const e = useRef(0);
  const mouseTilt = useRef({ x: 0, y: 0 });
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

  useFrame(({ gl }) => {
    gl.setClearAlpha(0);
  }, -1);

  useFrame((state, dt) => {
    const step = Math.min(dt, 0.08);
    const c = ctrl.current;
    const t = state.clock.elapsedTime;
    const p = scroll?.get() ?? 0;
    const w = size.width, aspect = size.width / size.height;
    const mobile = w < 768, tablet = w < 1100;
    const scrollEx = hero ? smoothstep(p, 0.4, 0.8) * 0.42 : 0;
    explodeRef.current = Math.max(explodeTarget.current, scrollEx);
    e.current = damp(e.current, explodeRef.current, 2.6, step);

    // Smooth damped mouse-follow parallax in Hero while keeping idle rotation & drag intact
    const heroFade = hero ? 1 - smoothstep(p, 0.22, 0.65) : 0;
    const useFollow = hero && !c.dragging && !reducedMotion;
    const targetMouseX = useFollow ? pointerRef.current.x * heroFade : 0;
    const targetMouseY = useFollow ? pointerRef.current.y * heroFade : 0;
    const mouseAlpha = Math.min(1, step * 5.5);
    mouseTilt.current.x = lerp(mouseTilt.current.x, targetMouseX, mouseAlpha);
    mouseTilt.current.y = lerp(mouseTilt.current.y, targetMouseY, mouseAlpha);

    if (!c.dragging) {
      c.vel = damp(c.vel, hero ? 0.28 : 0.18, 1.4, step);
      c.rot += c.vel * step;
      c.tilt = damp(c.tilt, 0, 2, step);
    }
    const s = spinner.current;
    s.rotation.y = damp(s.rotation.y, c.rot + (hero ? p * Math.PI * 0.9 : 0) + mouseTilt.current.x * 0.28, 8, step);
    s.rotation.x = damp(s.rotation.x, c.tilt + 0.12 + (hero ? p * 0.15 : 0) - mouseTilt.current.y * 0.18, 6, step);

    const base = mobile ? 0.78 : tablet ? 0.88 : 1;
    const sc = base * (c.hover ? 1.06 : 1);
    const m = mover.current;
    m.scale.setScalar(damp(m.scale.x, sc, 5, step));
    const x = hero ? (mobile ? 0 : lerp(tablet ? 1.25 : 1.8, tablet ? -1.75 : -2.45, smoothstep(p, 0.12, 0.48))) : 0;
    const y = hero ? (mobile ? 1.55 : 0) : mobile ? -0.15 : -0.75;
    m.position.x = damp(m.position.x, x + mouseTilt.current.x * 0.16, 14, step);
    m.position.y = damp(m.position.y, y + mouseTilt.current.y * 0.1 + Math.sin(t * 1.1) * (c.hover ? 0.08 : 0.04), 8, step);
    shadow.current.position.y = -1.35 - e.current * 1.35;
    shadow.current.scale.setScalar(1 + e.current * 0.2);

    const fit = mobile ? (base * 2.15) / (0.2867 * aspect) : Math.max(10.5, 3.6 / (0.2867 * aspect) + 2);
    const camZ = hero ? fit + e.current * 4.2 - p * 0.8 : fit + 2.2 + e.current * 3 - p * 2.6;
    camera.position.z = damp(camera.position.z, camZ, 10, step);
    camera.position.x = damp(camera.position.x, 0, 10, step);
    camera.position.y = damp(camera.position.y, 0.45 + e.current * 0.4, 8, step);
    camera.lookAt(0, mobile && hero ? 0.1 : 0, 0);
    key.current.intensity = damp(key.current.intensity, c.hover ? 105 : 78, 4, step);
  });

  return (
    <>
      <ambientLight intensity={0.28} color="#ffd9b0" />
      <spotLight ref={key} position={[4, 6.5, 5]} angle={0.48} penumbra={0.85} intensity={78} color="#ffc082" />
      {/* Warm orange studio rim / back lights (#ff6a00) */}
      <pointLight position={[-3.5, 2.2, -3.5]} intensity={52} color="#ff6a00" />
      <pointLight position={[2.8, 1.4, -3.8]} intensity={34} color="#ff6a00" />
      <pointLight position={[0, -2, 4]} intensity={6} color="#ffd2a8" />

      {/* Studio softbox HDRI environment (zero external network dependency) */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.6} color="#fff1dc" position={[3.5, 4.5, 3]} scale={[5, 2.5, 1]} />
        <Lightformer form="rect" intensity={1.4} color="#dfeaff" position={[-4.5, 2.5, 3]} scale={[3, 4, 1]} />
        <Lightformer form="rect" intensity={2.4} color="#ff6a00" position={[-3.5, 1.5, -3]} scale={[4, 3, 1]} />
        <Lightformer form="rect" intensity={1.8} color="#ff6a00" position={[3.5, 1.2, -3]} scale={[3, 2.5, 1]} />
        <Lightformer form="ring" intensity={1.2} color="#ffffff" position={[0, 6, 0]} rotation={[Math.PI / 2, 0, 0]} scale={4} />
      </Environment>

      <group ref={mover}>
        <group ref={shadow}>
          <ContactShadows opacity={0.55} scale={8} blur={2.8} far={3.5} resolution={256} color="#000000" />
        </group>
        <group ref={spinner}>
          {BURGER_MODEL_URL ? (
            <GlbBurger url={BURGER_MODEL_URL} explodeRef={explodeRef} handlers={handlers} />
          ) : (
            <ProceduralBurger
              explodeRef={explodeRef}
              activeLayerRef={activeLayerRef}
              handlers={handlers}
            />
          )}
        </group>
      </group>

      <Embers variant={variant} scroll={scroll} />
      {hero && <Bits scroll={scroll} />}
    </>
  );
};

export default function BurgerStage({
  variant = "hero",
  exploded,
  onToggle,
  scroll,
  active = true,
  activeLayer = null,
  testId,
}) {
  const ctrl = useRef({ rot: -0.4, vel: 0.28, tilt: 0, dragging: false, hover: false });
  const explodeTarget = useRef(exploded ? 1 : 0);
  const activeLayerRef = useRef(activeLayer);
  const pointerRef = useRef({ x: 0, y: 0 });
  const drag = useRef(null);
  const lock = useRef(0);
  const touch = useMemo(isTouchDevice, []);
  const reducedMotion = useMemo(
    () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
    []
  );

  useEffect(() => {
    explodeTarget.current = exploded ? 1 : 0;
  }, [exploded]);

  useEffect(() => {
    activeLayerRef.current = activeLayer;
  }, [activeLayer]);

  useEffect(() => {
    if (variant !== "hero" || !active || touch || reducedMotion) return;
    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
      pointerRef.current.x = clamp(nx, -1, 1);
      pointerRef.current.y = clamp(ny, -1, 1);
    };
    const onReset = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("blur", onReset);
    document.addEventListener("mouseleave", onReset);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", onReset);
      document.removeEventListener("mouseleave", onReset);
    };
  }, [variant, active, touch, reducedMotion]);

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
    if (drag.current) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now() };
    ctrl.current.dragging = true;
  };
  const move = (e) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    const now = performance.now();
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    const c = ctrl.current;
    c.rot += dx * 0.009;
    c.vel = clamp((dx * 0.009) / Math.max(0.008, (now - d.t) / 1000), -7, 7);
    c.tilt = clamp(c.tilt + dy * 0.003, -0.35, 0.35);
    drag.current = { id: d.id, x: e.clientX, y: e.clientY, t: now };
  };
  const up = (e) => {
    if (e && drag.current && e.pointerId !== undefined && e.pointerId !== drag.current.id) return;
    drag.current = null;
    ctrl.current.dragging = false;
  };

  useEffect(() => {
    const cancelDrag = () => {
      drag.current = null;
      ctrl.current.dragging = false;
    };
    window.addEventListener("pointerup", cancelDrag);
    window.addEventListener("pointercancel", cancelDrag);
    window.addEventListener("blur", cancelDrag);
    return () => {
      window.removeEventListener("pointerup", cancelDrag);
      window.removeEventListener("pointercancel", cancelDrag);
      window.removeEventListener("blur", cancelDrag);
    };
  }, []);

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
      onDoubleClick={() => ctrl.current.onDouble?.()}
    >
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, touch ? 1.5 : 1.8]}
        camera={{ fov: 32, position: [0, 0.45, 11] }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          canvas.addEventListener("webglcontextlost", (ev) => ev.preventDefault(), false);
        }}
      >
        <Suspense fallback={null}>
          <Rig
            variant={variant}
            ctrl={ctrl}
            explodeTarget={explodeTarget}
            activeLayerRef={activeLayerRef}
            pointerRef={pointerRef}
            reducedMotion={reducedMotion}
            scroll={scroll}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
