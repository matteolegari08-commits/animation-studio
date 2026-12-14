import * as T from 'three';
import { RoundedBoxGeometry } from 'rounded';
export const V = (...a) => new T.Vector3(...a),
  mix = (a, b, u) => a + (b - a) * u;
export function ease(a, b, t) {
  let u = T.MathUtils.clamp((t - a) / (b - a), 0, 1);
  return u * u * (3 - 2 * u);
}
export function rng(seed) {
  let n = seed >>> 0;
  return () => (n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296;
}
export function put(parent, obj, x = 0, y = 0, z = 0) {
  obj.position.set(x, y, z);
  parent.add(obj);
  return obj;
}
export function group(p, ...xyz) {
  return put(p, new T.Group(), ...xyz);
}
export const matte = (color, opt = {}) =>
  new T.MeshStandardMaterial({ color, roughness: 0.82, ...opt });
export const lit = (color, s = 1) =>
  new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(s) });
export function mesh(p, g, m, ...xyz) {
  const a = put(p, new T.Mesh(g, m.isMaterial ? m : matte(m)), ...xyz);
  a.castShadow = a.receiveShadow = !a.material.isMeshBasicMaterial;
  return a;
}
const shapes = new Map();
function cached(k, fn) {
  if (!shapes.has(k)) shapes.set(k, fn());
  return shapes.get(k);
}
export function box(p, m, x, y, z, w, h, d, r = 0) {
  const geo = cached([w, h, d, r].join(), () =>
    r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
  );
  return mesh(p, geo, m, x, y, z);
}
export function ball(p, m, x, y, z, w, h = w, d = w, n = 24) {
  const a = mesh(
    p,
    cached('s' + n, () => new T.SphereGeometry(1, n, Math.ceil(n * 0.68))),
    m,
    x,
    y,
    z,
  );
  a.scale.set(w, h, d);
  return a;
}
export function cyl(p, m, x, y, z, r, h, top = r, n = 24) {
  return mesh(
    p,
    cached('c' + [r, h, top, n], () => new T.CylinderGeometry(top, r, h, n)),
    m,
    x,
    y,
    z,
  );
}
export function link(a, start, end) {
  a.position.lerpVectors(start, end, 0.5);
  a.scale.y = start.distanceTo(end);
  a.quaternion.setFromUnitVectors(V(0, 1, 0), end.clone().sub(start).normalize());
  return a;
}
export function line(p, m, a, b, r = 0.012) {
  return link(cyl(p, m, 0, 0, 0, r, 1, r, 10), V(...a), V(...b));
}
export function torus(p, m, x, y, z, r, d) {
  return mesh(p, new T.TorusGeometry(r, d, 12, 56), m, x, y, z);
}
export function tex(w, h, paint) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  paint(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
export function plane(p, m, x, y, z, w, h) {
  const a = mesh(p, new T.PlaneGeometry(w, h), m, x, y, z);
  a.castShadow = false;
  return a;
}
export function fabric(color, kind = 'wool', seed = 10) {
  const rand = rng(seed);
  const t = tex(512, 512, (c, w, h) => {
    c.fillStyle = color;
    c.fillRect(0, 0, w, h);
    if (kind === 'wood')
      for (let i = 0; i < 520; i++) {
        c.strokeStyle = rand() < 0.52 ? '#1e050524' : '#ffe6b319';
        c.lineWidth = rand() * 3;
        c.beginPath();
        let y = rand() * 512;
        c.moveTo(-2, y);
        c.bezierCurveTo(150, y + rand() * 25 - 12, 320, y + rand() * 25 - 12, 514, y);
        c.stroke();
      }
    if (kind === 'wool')
      for (let x = 0; x < w; x += 16)
        for (let y = -6; y < h; y += 12) {
          c.strokeStyle = '#fff5cf40';
          c.lineWidth = 3;
          c.beginPath();
          c.moveTo(x, y);
          c.lineTo(x + 7, y + 6);
          c.lineTo(x + 14, y);
          c.stroke();
          c.strokeStyle = '#160c2633';
          c.beginPath();
          c.moveTo(x + 15, y);
          c.lineTo(x + 15, y + 12);
          c.stroke();
        }
    const data = c.getImageData(0, 0, w, h);
    for (let i = 0; i < data.data.length; i += 4) {
      let noise = (rand() - 0.5) * (kind === 'paint' ? 6 : 19);
      for (let j = 0; j < 3; j++) data.data[i + j] += noise;
    }
    c.putImageData(data, 0, 0);
  });
  return matte(0xffffff, { map: t, bumpMap: t, bumpScale: 0.0018 });
}
export function halo(p, color, x, y, z, size, opacity = 0.6) {
  const map = cached('glow', () =>
    tex(128, 128, (c) => {
      let g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
      ['#fff', '#ffffff60', '#ffffff17', '#ffffff00'].forEach((a, i) =>
        g.addColorStop([0, 0.14, 0.4, 1][i], a),
      );
      c.fillStyle = g;
      c.fillRect(0, 0, 128, 128);
    }),
  );
  const sprite = put(
    p,
    new T.Sprite(
      new T.SpriteMaterial({
        map,
        color,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    ),
    x,
    y,
    z,
  );
  sprite.scale.set(size, size, 1);
  return sprite;
}
// Static repetitions share one draw call and a single geometry.
export function batch(root) {
  root.updateWorldMatrix(true, true);
  const groups = new Map();
  for (const a of root.children)
    if (a.isMesh && !a.material.transparent) {
      const key = a.geometry.uuid + a.material.uuid;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(a);
    }
  for (const list of groups.values())
    if (list.length > 3) {
      const a = list[0],
        inst = new T.InstancedMesh(a.geometry, a.material, list.length);
      inst.castShadow = a.castShadow;
      inst.receiveShadow = a.receiveShadow;
      list.forEach((v, i) => {
        inst.setMatrixAt(i, v.matrix);
        root.remove(v);
      });
      root.add(inst);
    }
}
