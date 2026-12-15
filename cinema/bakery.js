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
} from 'core/kit';

export const tau = Math.PI * 2;
export const ring = (p, m, x, y, z, r, d) => {
  const a = torus(p, m, x, y, z, r, d);
  a.rotation.x = Math.PI / 2;
  return a;
};
export function lathe(p, m, points, n = 64) {
  return mesh(
    p,
    new T.LatheGeometry(
      points.map((v) => new T.Vector2(...v)),
      n,
    ),
    m,
  );
}
export function decal(p, x, y, z, w, h, paint, bright = false) {
  const map = tex(768, Math.round((768 * h) / w), paint);
  const a = plane(
    p,
    bright
      ? new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false })
      : matte(0xffffff, { map, transparent: true, depthWrite: false }),
    x,
    y,
    z,
    w,
    h,
  );
  a.receiveShadow = false;
  return a;
}
export function shade(p, x, y, z, w, d, a) {
  const m = new T.MeshBasicMaterial({
    map: tex(128, 128, (c) => {
      const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, '#1e060f');
      g.addColorStop(0.54, '#22061890');
      g.addColorStop(1, '#29132a00');
      c.fillStyle = g;
      c.fillRect(0, 0, 128, 128);
    }),
    transparent: true,
    depthWrite: false,
    opacity: a,
  });
  const s = plane(p, m, x, y, z, w, d);
  s.rotation.x = -Math.PI / 2;
  return s;
}
export function pastry(p, seed = 8) {
  const g = group(p),
    r = rng(seed);
  // Parametric icing follows the uneven pastry and drips down its outside edge.
  const dough = fabric('#d67a32', 'paint');
  const pink = matte(0xf34479, { roughness: 0.29 });
  const R = 0.224,
    r0 = 0.101;
  function pt(a, b, k = 0) {
    const rr = r0 + k + 0.0025 * Math.cos(a * 7 + b * 4) + 0.003 * Math.sin(a * 5 + b * 2);
    const rad = R + 0.004 * Math.sin(5 * a) + rr * Math.cos(b);
    return V(Math.sin(a) * rad, rr * 0.84 * Math.sin(b), Math.cos(a) * rad);
  }
  for (const ice of [false, true]) {
    const xyz = [],
      idx = [],
      uv = [],
      n = 112,
      m = ice ? 22 : 36;
    for (let i = 0; i <= n; i++) {
      const a = (tau * i) / n,
        low =
          0.19 -
          0.85 * Math.pow(0.5 + 0.5 * Math.sin(12 * a + 0.7 * Math.sin(a * 5)), 4) -
          0.14 * Math.sin(7 * a);
      for (let j = 0; j <= m; j++) {
        const b = ice ? low + ((Math.PI + 0.12 * Math.sin(a * 6) - low) * j) / m : (tau * j) / m;
        xyz.push(...pt(a, b, ice ? 0.008 * Math.min(1, j, m - j) - 0.003 : 0).toArray());
        uv.push(i / n, j / m);
        if (i < n && j < m) {
          const q = i * (m + 1) + j;
          idx.push(q, q + m + 1, q + 1, q + 1, q + m + 1, q + m + 2);
        }
      }
    }
    const geo = new T.BufferGeometry();
    geo.setIndex(idx);
    geo.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    geo.computeVertexNormals();
    mesh(g, geo, ice ? pink : dough);
  }
  const sugar = [0xffeaaa, 0x4af2ed, 0xffbb14, 0xffffff, 0x87358a, 0xff4847].map((c) =>
    matte(c, { roughness: 0.42 }),
  );
  for (let i = 0; i < 118; i++) {
    const a = ((i + r()) / 118) * tau,
      b = 0.39 + r() * 2.35,
      v = pt(a, b, 0.011);
    const s = ball(g, sugar[i % sugar.length], ...v.toArray(), 0.006, 0.006, 0.017, 9);
    const axis = V(Math.cos(a), 0, -Math.sin(a)),
      lat = V(-Math.sin(a) * Math.sin(b), Math.cos(b), -Math.cos(a) * Math.sin(b));
    const spin = r() * tau;
    s.quaternion.setFromUnitVectors(
      V(0, 0, 1),
      axis.multiplyScalar(Math.sin(spin)).addScaledVector(lat, Math.cos(spin)).normalize(),
    );
  }
  batch(g);
  return g;
}
export function saucer(p, x, y, z) {
  const g = group(p, x, y, z),
    porcelain = matte(0xfff2d9, { roughness: 0.26 });
  lathe(g, porcelain, [
    [0, 0.003],
    [0.28, 0.003],
    [0.31, 0.008],
    [0.408, 0.047],
    [0.414, 0.056],
    [0.401, 0.06],
    [0.32, 0.034],
    [0.295, 0.025],
    [0, 0.025],
  ]);
  ring(g, 0x00848c, 0, 0.057, 0, 0.39, 0.005);
  ring(g, 0xe29232, 0, 0.05, 0, 0.367, 0.003);
  shade(g, 0, 0.002, 0, 1.11, 1.01, 0.79);
  return g;
}
export function cup(parent, x, y, z) {
  const root = group(parent, x, y, z),
    ocean = matte(0x008b98, { roughness: 0.21 }),
    cream = matte(0xfff4cd, { roughness: 0.22 }),
    cocoa = matte(0x542019, { roughness: 0.24 });
  lathe(
    root,
    ocean,
    [
      [0, 0],
      [0.27, 0],
      [0.31, 0.01],
      [0.32, 0.055],
      [0.39, 0.1],
      [0.437, 0.19],
      [0.454, 0.3],
      [0.455, 0.565],
      [0.45, 0.594],
      [0.437, 0.6],
      [0.415, 0.595],
      [0.414, 0.5],
      [0.4, 0.15],
      [0, 0.12],
    ],
    80,
  );
  ring(root, cream, 0, 0.59, 0, 0.44, 0.02);
  ring(root, cream, 0, 0.535, 0, 0.456, 0.007);
  ring(root, 0xffb742, 0, 0.51, 0, 0.456, 0.004);
  mesh(root, new T.TorusGeometry(0.198, 0.051, 14, 48, Math.PI * 1.14), ocean, 0.428, 0.3, 0).rotation.z =
    -Math.PI * 0.57;
  const liquid = group(root, 0, 0.547, 0);
  cyl(liquid, cocoa, 0, -0.015, 0, 0.417, 0.03, 0.417, 80);
  const foam = matte(0xe19766),
    rand = rng(90);
  for (let i = 0; i < 100; i++) {
    const a = rand() * tau,
      d = 0.382 + 0.026 * rand(),
      s = 0.004 + rand() ** 3 * 0.013;
    ball(liquid, foam, Math.sin(a) * d, 0, Math.cos(a) * d, s, 0.006, s, 8);
  }
  batch(liquid);
  for (let i = -4; i <= 4; i++) {
    const g = group(root);
    g.rotation.y = i * 0.32;
    const star = group(g, 0, 0.345, 0.455);
    for (let j = 0; j < 2; j++) ball(star, cream, 0, 0, 0, j ? 0.036 : 0.011, j ? 0.011 : 0.051, 0.004, 12);
  }
  shade(root, 0, 0.002, 0, 1.27, 1.17, 0.65);
  return { root, cocoa, liquid };
}
export function cafe(scene, seed = 93) {
  const rand = rng(seed),
    back = group(scene),
    walnut = fabric('#733833', 'wood'),
    gold = matte(0xffad48, { metalness: 0.43, roughness: 0.27 }),
    jade = matte(0x075462),
    mint = matte(0x61d0c0),
    ivory = matte(0xffdfae),
    wine = matte(0xa33144),
    light = lit(0xffb358, 3.8);
  const top = fabric('#bb6944', 'wood', 39);
  top.map.wrapS = top.map.wrapT = T.RepeatWrapping;
  top.map.repeat.set(2, 2);
  box(back, walnut, 0, 0.62, 0.92, 6.8, 0.72, 1.37, 0.07);
  box(back, top, 0, 0.976, 0.92, 6.9, 0.148, 1.39, 0.049);
  box(back, gold, 0, 0.955, 1.616, 6.75, 0.016, 0.009);
  box(back, jade, 0, 0.1, 1.54, 6.7, 1.55, 0.14);
  for (let i = -22; i <= 22; i++) box(back, jade, i * 0.143, 0.13, 1.63, 0.105, 1.44, 0.062, 0.024);
  box(back, gold, 0, 0.889, 1.625, 6.68, 0.04, 0.027);
  box(back, jade, 0, 1.75, -3.11, 12, 12, 0.22);
  // Evening streetscape seen through the arched shop window.
  for (let j = 0; j < 7; j++)
    box(back, j % 3 === 0 ? gold : walnut, 0, 4.22 + j * 0.125, -2.86, 9, 0.096, 0.16, 0.012);
  const sky = tex(1536, 1024, (c, w, h) => {
    const grad = c.createLinearGradient(0, 0, 0, h);
    ['#111539', '#3e4ea1', '#ec839b', '#ffbe82'].forEach((col, i) => grad.addColorStop(i / 3, col));
    c.fillStyle = grad;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 200; i++) {
      c.fillStyle = '#fffbcc';
      c.fillRect(rand() * w, rand() * 600, 2, 2);
    }
    c.fillStyle = '#ffe2a6';
    c.beginPath();
    c.arc(1080, 316, 106, 0, tau);
    c.fill();
    for (let j = 0; j < 3; j++)
      for (let x = -90; x < w; x += 100 + rand() * 74) {
        const y = 385 + j * 156 + rand() * 184;
        c.fillStyle = ['#454579', '#292d5c', '#182042'][j];
        c.fillRect(x, y, 160, h);
        c.fillRect(x + 54, y - 70, 16, 85);
        c.fillRect(x - 9, y, 174, 11);
        c.beginPath();
        c.moveTo(x - 3, y);
        c.lineTo(x + 62, y - 82);
        c.lineTo(x + 144, y);
        c.fill();
        for (let xx = 0; xx < 4; xx++)
          for (let yy = 0; yy < 8; yy++) {
            c.fillStyle = rand() < 0.36 ? '#ffd18d' : '#545085';
            c.fillRect(x + 10 + xx * 33, y + 16 + yy * 46, 15, 24);
          }
      }
  });
  plane(back, new T.MeshBasicMaterial({ map: sky }), 0, 2.4, -2.962, 4.78, 3.53);
  for (const x of [-2.32, -1.23, 1.23, 2.32]) box(back, walnut, x, 2.36, -2.86, 0.098, 3.76, 0.17, 0.019);
  for (const y of [0.8, 3.24, 4.04]) box(back, walnut, 0, y, -2.86, 5, 0.11, 0.17, 0.017);
  for (let i = -12; i <= 12; i++) {
    const g = group(back, i * 0.206, 3.9, -2.59);
    box(g, i % 2 ? wine : ivory, 0, 0, 0, 0.207, 0.59, 0.65, 0.015);
    ball(g, i % 2 ? wine : ivory, 0, -0.28, 0.27, 0.104, 0.12, 0.064, 14);
  }
  for (let j = 0; j < 2; j++)
    for (let i = -6; i <= 6; i++) {
      const x = i * 0.397,
        y = 2.95 + x * x * 0.105 - j * 0.23;
      if (j === 0) {
        line(back, walnut, [x, y, -2.42], [x + 0.397, 2.95 + (x + 0.397) ** 2 * 0.105, -2.42], 0.01);
        cyl(back, gold, x, y - 0.044, -2.42, 0.033, 0.081);
        ball(back, light, x, y - 0.124, -2.42, 0.054, 0.072, 0.054, 12);
        halo(back, 0xff963a, x, y - 0.13, -2.32, 0.54, 0.51);
      }
    }
  // Solid brass lettering and a croissant motif on the valance.
  decal(
    back,
    0,
    2.375,
    -2.78,
    1.7,
    0.55,
    (c, w, h) => {
      c.fillStyle = '#ffdfa8';
      c.font = '137px Lilita';
      c.textAlign = 'center';
      c.fillText('DOLCE', w / 2, 126);
      c.font = '61px Lilita';
      c.fillText('•   L U N A   •', w / 2, 204);
    },
    true,
  );
  for (const side of [-1, 1]) {
    const rack = group(back, side * 2.35, 0, -2.12);
    box(rack, walnut, 0, 1.82, -0.4, 1.55, 3.48, 0.21, 0.03);
    for (let j = 0; j < 4; j++) {
      const y = 0.5 + j * 0.727;
      box(rack, walnut, 0, y, 0, 1.61, 0.1, 0.7, 0.027);
      box(rack, gold, 0, y + 0.016, 0.357, 1.61, 0.022, 0.015);
      for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * 0.37,
          h = 0.33 + 0.2 * rand();
        if (j % 2) {
          const jar = group(rack, x, y + 0.055, 0);
          cyl(jar, [mint, wine, ivory, jade][(i + j) % 4], 0, h * 0.5, 0, 0.145, h, 0.14);
          cyl(jar, gold, 0, h, 0, 0.151, 0.056);
          ball(jar, gold, 0, h + 0.053, 0, 0.04);
          ball(jar, ivory, 0, h * 0.51, 0.135, 0.086, 0.084, 0.013);
          torus(jar, walnut, 0, h * 0.51, 0.151, 0.063, 0.005);
        } else {
          for (let k = 0; k < 3; k++) {
            const bread = ball(
              rack,
              k === 2 ? 0xce672b : 0xec9442,
              x,
              y + 0.134 + 0.119 * k,
              0.055,
              0.17,
              0.089,
              0.2,
              16,
            );
            bread.rotation.y = rand();
            bread.rotation.z = 0.12 * rand();
          }
        }
      }
    }
    for (const x of [-0.79, 0.79]) box(rack, walnut, x, 1.5, 0.1, 0.07, 3.9, 0.47, 0.02);
    const lamp = group(back, side * 1.48, 2.75, -1.09);
    cyl(lamp, walnut, 0, 0.97, 0, 0.016, 1.83);
    cyl(lamp, gold, 0, 0.27, 0, 0.077, 0.19);
    lathe(lamp, jade, [
      [0.32, 0],
      [0.31, 0.05],
      [0.16, 0.205],
      [0.081, 0.255],
      [0, 0.255],
    ]);
    ring(lamp, gold, 0, 0, 0, 0.315, 0.019);
    ball(lamp, light, 0, -0.02, 0, 0.11, 0.12, 0.11);
    halo(lamp, 0xffae5f, 0, -0.066, 0.15, 1.55, 0.61);
  }
  box(back, walnut, 0, 0.54, -1.84, 8, 0.95, 0.8, 0.025);
  box(back, gold, 0, 1.018, -1.84, 8, 0.035, 0.9);
  // Counter dressing, folded napkin, stirrers, fluted vase and foliage.
  const vase = group(back, -1.51, 1.05, 0.65);
  lathe(vase, mint, [
    [0.01, 0],
    [0.12, 0],
    [0.17, 0.23],
    [0.1, 0.4],
    [0.1, 0.46],
  ]);
  ring(vase, gold, 0, 0.456, 0, 0.1, 0.012);
  for (let i = 0; i < 12; i++) {
    const a = i * 2.4,
      d = 0.15 + rand() * 0.16,
      k = 0.62 + rand() * 0.36;
    const x = d * Math.sin(a),
      z = d * Math.cos(a);
    line(vase, 0x337357, [0, 0.25, 0], [x, k, z], 0.007);
    ball(vase, i % 2 ? 0x4ea860 : 0x96bf54, x, k, z, 0.058, 0.167, 0.043, 12).rotation.z = -x * 3;
  }
  const towel = fabric('#b92a47', 'wool'),
    napkin = group(back, -0.9, 1.053, 1.14);
  napkin.rotation.y = 0.33;
  box(napkin, towel, 0, 0.019, 0, 0.49, 0.038, 0.64, 0.018);
  for (const x of [-0.2, -0.18, 0.18, 0.2]) box(napkin, ivory, x, 0.039, 0, 0.008, 0.003, 0.622);
  ball(napkin, gold, 0.04, 0.064, -0.19, 0.079, 0.023, 0.102);
  box(napkin, gold, 0.04, 0.058, 0.067, 0.038, 0.022, 0.4, 0.01);
  for (let i = 0; i < 34; i++) {
    let a = rand() * tau,
      d = 0.43 + rand() * 0.18;
    if (Math.cos(a) > -0.55)
      ball(
        back,
        0xd78f4d,
        d * Math.sin(a),
        1.054,
        0.67 + d * Math.cos(a),
        0.007 + rand() * 0.009,
        0.008,
        0.009,
        7,
      );
  }
  batch(back);
  const dots = new Float32Array(150 * 3),
    geo = new T.BufferGeometry();
  for (let i = 0; i < dots.length; i += 3) {
    dots[i] = rand() * 6 - 3;
    dots[i + 1] = rand() * 4;
    dots[i + 2] = -rand() * 2.2;
  }
  geo.setAttribute('position', new T.BufferAttribute(dots, 3));
  const dust = put(
    scene,
    new T.Points(
      geo,
      new T.PointsMaterial({
        color: 0xffe6a8,
        size: 0.013,
        transparent: true,
        opacity: 0.57,
        depthWrite: false,
      }),
    ),
  );
  return (t) => {
    dust.position.set(0.13 * Math.sin(t * 0.69), 0.23 * Math.sin(t * 0.56), 0);
  };
}
