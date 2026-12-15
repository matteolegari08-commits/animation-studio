import * as T from 'three';
import {
  V,
  rng,
  put,
  ball,
  box,
  cyl,
  line,
  torus,
  lit,
  matte,
  mesh,
  group,
  plane,
  tex,
  halo,
  fabric,
  batch,
  ease,
} from 'core/kit';
import { tau, ring } from 'cinema/bakery';

export function parasol(parent) {
  const g = group(parent),
    h = group(g, 0, 0.305, 0);
  cyl(g, 0xe8a656, 0, 0.145, 0, 0.006, 0.326);
  const coral = matte(0xff3054),
    ivory = matte(0xfff1bc);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * tau;
    const geo = new T.CylinderGeometry(0.003, 0.205, 0.083, 5, 1, true, a, tau / 12);
    const canopy = mesh(h, geo, i % 2 ? ivory : coral, 0, -0.041, 0);
    canopy.material.side = T.DoubleSide;
    line(h, 0xffcf6e, [0, 0, 0], [0.209 * Math.sin(a), -0.084, 0.209 * Math.cos(a)], 0.002);
  }
  ball(h, 0xf64a45, 0, 0, 0, 0.017);
  return {
    root: g,
    open(u) {
      h.scale.set(u, 1, u);
    },
  };
}
export function splash(parent, choc, seed = 5) {
  const g = group(parent, 0, 0.547, 0),
    rand = rng(seed);
  const drops = Array.from({ length: 68 }, (_, i) => {
    const a = i * 2.4,
      s = 0.009 + rand() ** 2 * 0.034;
    return {
      o: ball(g, choc, 0, 0, 0, s, s, s, 12),
      s,
      a,
      h: 0.12 + rand() * 0.63,
      v: 0.22 + rand() * 0.64,
      delay: rand() * 0.068,
    };
  });
  const n = 112,
    pos = new Float32Array((n + 1) * 9),
    ix = [];
  for (let i = 0; i < n; i++)
    for (let j = 0; j < 2; j++) {
      const k = i * 3 + j;
      ix.push(k, k + 1, k + 3, k + 1, k + 4, k + 3);
    }
  const geo = new T.BufferGeometry(),
    verts = new T.BufferAttribute(pos, 3);
  geo.setIndex(ix);
  geo.setAttribute('position', verts);
  const shell = mesh(g, geo, choc.clone());
  shell.material.side = T.DoubleSide;
  shell.frustumCulled = false;
  const waves = [0, 1, 2].map(() => ring(g, 0xbf6942, 0, 0.002, 0, 0.35, 0.005));
  return (time) => {
    g.visible = time >= 0 && time < 1.6;
    if (!g.visible) return;
    const lift = ease(0, 0.134, time) * (1 - ease(0.134, 0.47, time)),
      spread = ease(0, 0.46, time);
    shell.visible = lift > 0.006;
    for (let i = 0; i <= n; i++) {
      const a = (tau * i) / n,
        pike = 0.19 + 0.25 * (0.5 + 0.5 * Math.sin(9 * a + Math.sin(4 * a))) ** 3 + 0.035 * Math.cos(4 * a);
      for (let j = 0; j < 3; j++) {
        const u = j / 2,
          r = 0.245 + 0.139 * spread + u * u * lift * (0.072 + 0.21 * pike);
        verts.setXYZ(i * 3 + j, r * Math.sin(a), lift * (u * pike) - 0.004, r * Math.cos(a));
      }
    }
    verts.needsUpdate = true;
    geo.computeVertexNormals();
    for (const { o, s, a, h, v, delay } of drops) {
      const t = time - delay,
        dy = h - (t - Math.sqrt(h / 5)) ** 2 * 5;
      o.visible = t >= 0 && dy > -0.72;
      const d = 0.27 + t * v;
      o.position.set(Math.sin(a) * d, dy, Math.cos(a) * d);
      o.scale.y = s * (1 + Math.abs(10 * t - 2 * Math.sqrt(5 * h)) * 0.42);
      o.rotation.set(0.37 * Math.cos(a), 0, -0.37 * Math.sin(a));
    }
    waves.forEach((o, i) => {
      const u = (time - i * 0.18) / 0.77;
      o.visible = u > 0 && u < 1;
      o.scale.set(0.65 + 0.53 * u, 0.65 + 0.53 * u, Math.sin(Math.PI * u));
    });
  };
}
export function glint(ctx, x, y, r, t) {
  if (r < 1) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(t);
  ctx.fillStyle = '#fffee6';
  ctx.shadowColor = '#ffbc23';
  ctx.shadowBlur = 23;
  ctx.beginPath();
  for (let j = 0; j < 4; j++) {
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(0, 0, 0.72 * r, 0);
    ctx.lineTo(0, 0);
    ctx.fill();
    ctx.rotate(Math.PI / 2);
  }
  ctx.restore();
}
