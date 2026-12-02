import * as THREE from "three";

const seeded = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);

export const TOP_H = 0.95;
export const BUN_R = 1.62;

export const topBunGeo = () => {
  const pts = [new THREE.Vector2(0, -0.06), new THREE.Vector2(1.5, -0.06), new THREE.Vector2(BUN_R, 0.02)];
  for (let i = 1; i <= 24; i++) {
    const phi = Math.PI / 2 - (i / 24) * (Math.PI / 2);
    pts.push(new THREE.Vector2(BUN_R * Math.sin(phi) + 0.0001, TOP_H * Math.pow(Math.cos(phi), 0.62)));
  }
  return new THREE.LatheGeometry(pts, 72);
};

export const bottomBunGeo = () =>
  new THREE.LatheGeometry(
    [[0, 0], [1.45, 0], [1.6, 0.08], [1.66, 0.22], [1.62, 0.36], [1.52, 0.42], [0, 0.42]].map(([x, y]) => new THREE.Vector2(x, y)),
    72
  );

export const pattyGeo = () => {
  const g = new THREE.CylinderGeometry(1.68, 1.72, 0.42, 72, 6);
  const p = g.attributes.position;
  const rnd = seeded(7);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), y = p.getY(i);
    const a = Math.atan2(z, x);
    const k = 1 + Math.sin(a * 7) * 0.012 + Math.sin(a * 13 + 1) * 0.01 + (rnd() - 0.5) * 0.02;
    p.setXYZ(i, x * k, y + (rnd() - 0.5) * 0.025, z * k);
  }
  g.computeVertexNormals();
  return g;
};

export const cheeseGeo = () => {
  const g = new THREE.BoxGeometry(2.95, 0.05, 2.95, 30, 1, 30);
  g.rotateY(Math.PI / 4);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i);
    const r = Math.hypot(x, z);
    if (r > 1.5) p.setY(i, p.getY(i) - Math.min(0.36, (r - 1.5) ** 2 * 1.1));
  }
  g.computeVertexNormals();
  return g;
};

export const lettuceGeo = (R = 1.88, seed = 3) => {
  const g = new THREE.RingGeometry(0.05, R, 140, 8);
  g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i);
    const a = Math.atan2(z, x) + seed;
    const r = Math.hypot(x, z) / R;
    const k = 1 + Math.sin(a * 9) * 0.035;
    p.setXYZ(i, x * k, Math.sin(a * 11 + r * 4) * 0.09 * r ** 1.5 + Math.cos(a * 5) * 0.04 * r, z * k);
  }
  g.computeVertexNormals();
  return g;
};

export const seedMatrices = (count = 70) => {
  const rnd = seeded(11);
  const d = new THREE.Object3D();
  return Array.from({ length: count }, () => {
    const phi = 0.12 + rnd() * 1.0;
    const th = rnd() * Math.PI * 2;
    const r = BUN_R * Math.sin(phi);
    d.position.set(r * Math.cos(th), TOP_H * Math.pow(Math.cos(phi), 0.62) + 0.005, r * Math.sin(th));
    d.rotation.set(-phi * Math.cos(th) * 0.0, th, phi * 0.9);
    d.scale.set(0.055, 0.022, 0.03);
    d.updateMatrix();
    return d.matrix.clone();
  });
};

export const crumbPositions = (count = 80) => {
  const rnd = seeded(5);
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const a = rnd() * Math.PI * 2;
    const r = 1.55 + rnd() * 0.75;
    // Bias crumbs slightly left/behind so they never drift over right-side Anatomy copy
    const x = Math.min(0.25, Math.cos(a) * r);
    const y = (rnd() - 0.5) * 3.8;
    const z = Math.sin(a) * r - 0.25;
    arr.set([x, y, z], i * 3);
  }
  return arr;
};

export const noiseTexture = () => {
  const s = 128, c = document.createElement("canvas");
  c.width = c.height = s;
  const ctx = c.getContext("2d");
  const img = ctx.createImageData(s, s);
  const rnd = seeded(9);
  for (let i = 0; i < s * s; i++) {
    const v = 110 + rnd() * 145;
    img.data.set([v, v, v, 255], i * 4);
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 3);
  return t;
};
