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

export function ribbon(head) {
  const hair = group(head),
    brown = matte(0x371928, { roughness: 0.5 }),
    auburn = matte(0x582033, { roughness: 0.5 }),
    rose = fabric('#ec345a');
  ball(hair, brown, 0, -0.045, -0.145, 0.514, 0.576, 0.435, 48);
  for (let i = 0; i < 2; i++) {
    const sign = i ? 1 : -1;
    for (let j = 0; j < 4; j++) {
      const lock = ball(
        hair,
        j === 2 ? auburn : brown,
        sign * (0.39 + j * 0.019),
        -0.137 + j * 0.036,
        0.133 - j * 0.065,
        0.108,
        0.381,
        0.137,
        26,
      );
      lock.rotation.z = sign * (0.08 - j * 0.07);
    }
    torus(hair, 0xffcb55, sign * 0.434, -0.18, 0.198, 0.057, 0.014).rotation.y = sign * 0.47;
  }
  for (let i = 0; i < 6; i++)
    ball(
      hair,
      i === 3 ? auburn : brown,
      -0.25 + i * 0.063,
      0.303 + i * 0.033,
      0.289 - i * 0.037,
      0.239,
      0.116,
      0.127,
    ).rotation.z = 0.62 - i * 0.049;
  ball(hair, brown, 0.286, 0.28, 0.282, 0.221, 0.112, 0.129).rotation.z = -0.66;
  const bow = group(hair, -0.289, 0.438, 0.116);
  bow.rotation.z = 0.47;
  for (let s of [-1, 1]) {
    const petal = ball(bow, rose, s * 0.125, 0.039, 0, 0.142, 0.118, 0.088);
    petal.rotation.z = 0.37 * s;
    ball(bow, 0xbc163c, s * 0.139, 0.023, 0.076, 0.079, 0.03, 0.019).rotation.z = s * 0.31;
  }
  ball(bow, rose, 0, 0, 0.045, 0.077, 0.089, 0.073);
  return bow;
}
export function splat(head, sign) {
  const g = group(head),
    m = matte(0x5d2117, { roughness: 0.25 });
  for (const [x, y, a, b] of [
    [0.28, 0.19, 0.076, 0.05],
    [0.265, 0.158, 0.025, 0.089],
    [0.34, 0.1, 0.036, 0.034],
    [0.31, -0.1, 0.056, 0.042],
    [0.279, -0.148, 0.021, 0.054],
    [0.25, -0.2, 0.015, 0.02],
    [0.18, 0.17, 0.025, 0.018],
    [-0.26, -0.134, 0.034, 0.027],
  ]) {
    const v = V(x * sign, y, Math.sqrt(0.47 ** 2 - x * x - y * y)),
      blob = ball(g, m, ...v.toArray(), a, b, 0.023);
    blob.quaternion.setFromUnitVectors(V(0, 0, 1), v.normalize());
  }
  return g;
}
export function duck(parent) {
  const root = group(parent),
    head = group(root, 0, 0.244, 0);
  const down = matte(0xffbf18, { roughness: 0.71 }),
    light = matte(0xffdf42),
    bill = matte(0xff6814, { roughness: 0.36 }),
    ink = matte(0x150f25, { roughness: 0.2 }),
    white = lit(0xfffefa, 1.42),
    blush = matte(0xff7539);
  ball(root, down, 0, 0.063, 0, 0.116, 0.157, 0.111, 36);
  ball(root, light, 0, 0.05, 0.052, 0.091, 0.13, 0.076);
  ball(head, down, 0, 0, 0, 0.189, 0.166, 0.167, 42);
  const tuft = group(head, 0, 0.14, -0.011);
  for (let i = 0; i < 3; i++)
    ball(
      tuft,
      i === 1 ? down : light,
      (i - 1) * 0.025,
      0.024,
      0,
      0.022,
      0.044 + 0.012 * (i % 2),
      0.023,
    ).rotation.z = (1 - i) * 0.51 - 0.22;
  const beak = group(head, 0, -0.038, 0.155);
  ball(beak, bill, 0, 0, 0.022, 0.072, 0.022, 0.067);
  const jaw = group(beak, 0, -0.012, -0.012);
  ball(jaw, 0xcc3b13, 0, -0.005, 0.027, 0.063, 0.018, 0.056);
  const shades = group(head);
  const eyes = [],
    wings = [];
  for (const s of [-1, 1]) {
    const eye = group(head, s * 0.081, 0.012, 0.147);
    eye.rotation.y = s * 0.35;
    eyes.push(eye);
    ball(eye, ink, 0, 0, 0, 0.023, 0.035, 0.014);
    ball(eye, white, -0.006, 0.011, 0.014, 0.006, 0.008, 0.003);
    const cheek = ball(head, blush, s * 0.12, -0.033, 0.125, 0.032, 0.016, 0.009);
    cheek.rotation.y = s * 0.61;
    const wing = group(root, s * 0.096, 0.108, 0);
    wings.push(wing);
    for (let i = 0; i < 3; i++)
      ball(
        wing,
        i === 2 ? down : light,
        s * (0.053 - i * 0.006),
        -0.012,
        0.048 - i * 0.04,
        0.089 - i * 0.007,
        0.03,
        0.032,
      ).rotation.z = -s * 0.28;
    ball(root, bill, s * 0.058, -0.068, 0.046, 0.048, 0.025, 0.063);
    const lens = group(shades, s * 0.085, 0.011, 0.16);
    lens.rotation.y = 0.32 * s;
    ball(lens, ink, 0, 0, 0, 0.083, 0.061, 0.013);
    const rim = torus(lens, 0xfcb94c, 0, 0, 0, 0.078, 0.006);
    rim.scale.y = 0.74;
    for (let i = 0; i < 2; i++)
      line(
        lens,
        lit(0x487294),
        [-0.043 + i * 0.026, -0.013, 0.014],
        [-0.011 + i * 0.026, 0.038, 0.014],
        i ? 0.004 : 0.008,
      );
    line(shades, ink, [s * 0.153, 0.029, 0.134], [s * 0.191, 0.029, -0.05], 0.008);
  }
  line(shades, ink, [-0.032, 0.023, 0.181], [0.032, 0.023, 0.181], 0.01);
  return {
    root,
    head,
    wings,
    pose(t, { blink = 0, open = 0, flap = 0, glasses = 0, tilt = 0, yaw = 0, pitch = 0 }) {
      head.rotation.set(pitch, yaw, tilt, 'YXZ');
      tuft.rotation.z = 0.13 * Math.sin(6 * t) + tilt * 0.6;
      eyes.forEach((e) => (e.scale.y = 1 - 0.93 * blink));
      jaw.rotation.x = 0.8 * open;
      beak.rotation.x = -0.24 * open;
      wings.forEach((w, i) => (w.rotation.z = (i ? 1 : -1) * (0.16 + 0.11 * Math.sin(5 * t) + flap)));
      shades.visible = glasses > 0;
      shades.position.y = (1 - glasses) * 0.34;
    },
  };
}
