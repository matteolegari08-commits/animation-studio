import { splash, parasol, glint } from 'cinema/effects';
import * as T from 'three';
import { V, rng, put, ball, box, lit, matte, mesh, group, plane, tex, halo, mix, ease } from 'core/kit';
import { cafe, cup, saucer, pastry, shade, ring, tau } from 'cinema/bakery';
import { duck, ribbon, splat } from 'cinema/cast';
const cut = (at, a, b, c, d = c, fov = 44, blur = 9, focalOffset = 0, roll = 0) => ({
  at,
  eye: [a, b],
  aim: [c, d],
  fov,
  blur,
  focalOffset,
  roll,
});
const shots = [
  cut(0, [-0.19, 2.1, 1.46], [0.13, 1.9, 1.95], [0, 1.16, 0.65], [0, 1.24, 0.65], 61, 12, 0, [-7, 1]),
  cut(1.5, [-0.21, 1.93, 5.23], [0.22, 1.85, 4.59], [0, 1.54, 0.12], [0, 1.56, 0.16], 51, 6, -0.26),
  cut(
    3.2,
    [0.23, 1.97, 2.27],
    [0.18, 1.95, 1.87],
    [-0.64, 1.88, 0.12],
    [-0.63, 1.93, 0.12],
    51,
    13,
    -0.31,
    [3, -3],
  ),
  cut(
    4.6,
    [-0.28, 1.91, 2.31],
    [-0.16, 1.89, 1.86],
    [0.63, 1.91, 0.1],
    [0.62, 1.92, 0.1],
    50,
    12,
    -0.3,
    [-4, 2],
  ),
  cut(6, [0.07, 2.12, 2.19], [-0.12, 1.55, 2.13], [0, 1.26, 0.59], [0, 1.39, 0.58], 52, 10, 0),
  cut(7.6, [0.16, 1.57, 4.7], [-0.15, 1.68, 5.14], [0, 1.63, 0.18], [0, 1.53, 0.1], 51, 8, -0.25),
  cut(9.1, [0.05, 1.43, 2.17], [-0.09, 1.5, 1.61], [0, 1.32, 0.32], [0, 1.36, 0.34], 49, 13, -0.11),
  cut(11, [-0.31, 1.61, 4.9], [0.21, 1.91, 4.68], [0, 1.54, 0.12], [0, 1.46, 0.22], 52, 7, -0.31),
  cut(13, [0.24, 2.33, 1.98], [-0.17, 1.65, 2.05], [0, 1.23, 0.56], [0, 1.39, 0.6], 53, 10, -0.1),
  cut(
    15.1,
    [0.11, 1.52, 1.84],
    [-0.06, 1.48, 1.48],
    [0, 1.43, 0.65],
    [0, 1.46, 0.65],
    50,
    14,
    -0.15,
    [-3, 0],
  ),
  cut(16.6, [0.63, 2.37, 2.74], [1.38, 2.61, 2.39], [0.89, 1.55, 1], [0.89, 1.57, 1], 56, 8, 0),
  cut(17.7, [0.52, 1.97, 4.42], [1.08, 1.91, 4.18], [0.065, 1.65, 0.23], [0.26, 1.82, 0.32], 58, 6, -0.18),
  cut(19.24, [1.47, 2.66, 3.14], [0.56, 2.11, 3.06], [0.87, 1.92, 1], [0.89, 1.67, 1], 54, 11, -0.06),
  cut(
    20.7,
    [-0.32, 2.17, 2.98],
    [-0.06, 2.07, 2.18],
    [0.63, 1.81, 0.12],
    [0.615, 1.85, 0.13],
    51,
    13,
    -0.31,
    [3, -4],
  ),
  cut(22.7, [0.07, 2.53, 2.71], [0.36, 2.19, 2.46], [0.835, 1.72, 1], [0.8, 1.78, 1], 54, 12, -0.1),
];
const cues = [
  [0, 0.99, 'L’ULTIMA', 0, 0.77, '#ffc450'],
  [0.99, 2.38, 'CIAMBELLA.', 0, 0.73, '#ff738c'],
  [3.23, 4.59, 'L’HO VISTA PRIMA IO!', 3, 0.72, '#ff92ab'],
  [4.67, 5.97, 'E IO L’HO PAGATA.', 3, 0.72, '#63eceb'],
  [6.24, 7.53, 'FACCIAMO A METÀ?', 2, 0.74, '#ffda5c'],
  [9.64, 10.48, 'QUA!', 0, 0.737, '#ffcf33'],
  [11.11, 12.76, 'POVERINO, HA FAME!', 2, 0.741, '#ff94b1'],
  [13.1, 14.61, 'TIENI, È TUA.', 2, 0.758, '#70e1eb'],
  [16.79, 17.63, 'UN MOMENTO…', -1, 0.761],
  [20.87, 22.64, 'LA MIA CIOCCOLATA!', 2, 0.74, '#7aeaf5'],
  [22.87, 23.75, 'UNA CIAMBELLA', 1, 0.743, '#ff809b'],
  [23.75, 24.97, 'DI SALVATAGGIO.', 1, 0.743, '#ffcf45'],
];
const blend = (a, b, u) => a.map((v, i) => mix(v, b[i], u));
const impact = 19.43;
export default {
  duration: 25,
  shots,
  cues,
  overlay(ctx, t) {
    const gl = (x, y, time, r) =>
      glint(ctx, x, y, r * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - time) / 0.45))), t * 2);
    gl(282, 756, 0.27, 65);
    gl(815, 924, 0.61, 52);
    gl(784, 843, 15.87, 79);
    gl(322, 706, 16.08, 36);
    gl(282, 556, 23.43, 45);
  },
  setup({ scene, player, fill }) {
    const dust = cafe(scene),
      plate = saucer(scene, 0, 1.05, 0.65),
      mug = cup(scene, 0.89, 1.05, 1);
    const donut = pastry(scene),
      bird = duck(scene),
      water = splash(mug.root, mug.cocoa),
      sun = parasol(mug.root);
    const contact = shade(plate, 0, 0.03, 0, 0.84, 0.83, 0.86);
    const left = player(
      scene,
      { hat: false, scarf: '#dc214f', accent: '#ffcf69', skin: '#fff0df', lashes: true, armLength: 1.2 },
      0.4,
    );
    const bow = ribbon(left.head);
    const right = player(scene, { cap: '#028f9e', scarf: '#01828f', accent: '#ffb821', armLength: 1.2 }, 2);
    const stains = [splat(left.head, -1), splat(right.head, 1)];
    return (t, { ramp: E, pulse: B, hold: P, keys: K, step: M }) => {
      dust(t);
      const S = Math.sin,
        pi = Math.PI,
        elapsed = t - impact;
      const tug = P(1.63, 2.35, 7.79, 8.35),
        stretch = P(5.83, 6.53, 7.51, 7.91);
      const dispute = P(2.42, 2.94, 5.64, 6.1),
        reach = P(1.44, 2.19, 7.75, 8.31);
      const jerk = tug * (0.055 * S(6 * t) + 0.06 * dispute * S(4 * t));
      const shock = B(7.68, 0.74),
        soft = P(10.73, 11.44, 14.88, 15.45),
        worry = P(15.53, 16.35, 19.36, 19.44);
      const takeOff = 18.41,
        air = E(takeOff, impact),
        u = Math.max(0, Math.min(1, (t - takeOff) / (impact - takeOff)));
      const launch = 4 * u * (1 - u),
        bob = E(impact, impact + 0.12) * Math.exp(-2.51 * Math.max(0, elapsed)) * S(14 * elapsed);
      const x = jerk + air * 0.89,
        z = 0.65 - 0.104 * tug + 0.35 * air;
      const dip = P(18, 18.305, 18.34, 18.52);
      const y =
        1.169 +
        tug * (0.164 + 0.017 * S(t * 9) + stretch * 0.06) +
        launch * 1.26 +
        air * 0.46 -
        0.044 * dip -
        0.15 * bob +
        0.018 * E(19.8, 20.33) * S(t * 4);
      donut.position.set(x, y, z);
      donut.rotation.set(
        0.16 * tug + 0.04 * launch + 0.053 * bob,
        air * tau * 0.5 + 0.12 * tug * S(t * 6) + 0.14 * E(20, 21) * S(t * 2),
        jerk * 1.3 + 0.24 * launch - 0.12 * bob,
      );
      donut.scale.set(1 + 0.2 * stretch, 1 - 0.092 * stretch - 0.2 * dip, 1 - 0.073 * stretch);
      contact.material.opacity = 0.85 - 0.61 * tug - 0.85 * air;
      contact.position.x = jerk;
      water(elapsed);
      sun.root.visible = t > 22.76;
      sun.root.position.set(-0.271, 0.546, -0.048);
      sun.root.rotation.z = 0.27 + 0.07 * S(t * 4);
      sun.open(E(22.84, 23.23) + 0.12 * B(23.16, 0.22));
      sun.root.scale.setScalar(E(22.74, 23.03));
      const pop = E(8.7, 9.38),
        hop = E(13.13, 13.93),
        jump = S(hop * pi);
      const flap = P(9.27, 9.64, 10.19, 10.8) + P(13, 13.42, 14, 14.3) + P(18.14, 18.6, 19.49, 19.81);
      bird.root.visible = t >= 8.7;
      bird.root.position.set(
        x + 0.018 * pop * S(4 * t) * (1 - hop),
        y +
          0.025 +
          0.014 * S(5 * t) -
          0.47 * (1 - pop) +
          0.085 * B(9.14, 0.42) +
          0.374 * jump -
          0.066 * dip -
          0.047 * B(13.86, 0.34),
        mix(0.219, z, hop),
      );
      bird.root.scale.set(1 + 0.1 * dip, 1 - 0.19 * dip + 0.06 * launch, 1);
      const shades = E(15.41, 15.74) + 0.098 * B(15.71, 0.21);
      const beak =
        B(9.59, 0.31) +
        B(9.94, 0.37) +
        B(11.9, 0.26) +
        B(14.24, 0.23) +
        B(17.91, 0.37) +
        B(24.28, 0.32) +
        B(24.62, 0.24);
      bird.pose(t, {
        glasses: shades,
        open: beak,
        blink: B(9.4, 0.15) + B(10.65, 0.21) + B(14.83, 0.21),
        flap: flap * (0.72 + 0.57 * S(t * 27)) + 0.18 * S(6 * t) + 0.39 * E(20, 21),
        tilt: 0.17 * S(t * 3) + 0.26 * B(10.07, 0.75) - 0.25 * B(15.12, 0.66) - 0.21 * launch + 0.14 * bob,
        yaw: K(
          [9, -0.35],
          [9.63, 0],
          [10.23, 0.26],
          [11, 0.65],
          [12.1, -0.62],
          [13, 0.1],
          [14.2, 0],
          [15.65, -0.08],
          [16.4, 0.63],
          [17.71, 0.71],
          [18.45, 0.23],
          [19.63, -0.2],
          [22.6, -0.33],
          [24, -0.35],
          [25, -0.28],
        ),
        pitch:
          -0.24 * P(9.96, 10.42, 12.74, 13.1) +
          0.32 * jump +
          0.2 * dip -
          0.18 * launch +
          0.15 * S(t * 6) * E(20, 21),
      });
      fill.intensity = 1.52 + 0.78 * soft + 0.5 * P(22.59, 23.14, 25, 26);
      for (const [i, actor] of [left, right].entries()) {
        const sign = i ? 1 : -1,
          phase = i * 0.17;
        const insist = i ? P(4.44, 4.77, 5.74, 6.07) : P(3.08, 3.43, 4.23, 4.68);
        const speaking = i
          ? P(4.68, 4.72, 5.8, 5.95) +
            P(6.26, 6.31, 7.24, 7.41) +
            P(13.09, 13.2, 14.26, 14.37) +
            P(20.9, 21.03, 22.42, 22.58)
          : P(3.26, 3.34, 4.37, 4.49) + P(11.12, 11.29, 12.53, 12.71);
        const recoil = B(19.35 + phase * 0.6, 0.66),
          soaked = E(19.5, 19.88),
          surprise = B(20.93, 0.44);
        const dunk = E(18.34, 19.53);
        const focus = P(2.32, 2.88, 5.82, 6.33) + 0.48 * P(11.27, 11.52, 12.28, 12.76);
        const px = sign * (0.646 + 0.049 * stretch + 0.082 * shock + 0.05 * recoil);
        const sway =
          jerk * 0.64 -
          sign * (0.043 * insist + 0.053 * soft) +
          sign * 0.067 * recoil +
          0.025 * S(t * 3 + i) -
          0.036 * dunk;
        const heave =
          0.016 * S(4 * t + i) +
          0.069 * B(1.89 + phase, 0.63) -
          0.045 * stretch +
          0.052 * insist * S(10 * t) +
          0.114 * shock -
          0.085 * soft +
          0.067 * B(9.23 + phase, 0.48) +
          0.043 * launch +
          0.111 * recoil -
          0.041 * soaked +
          0.055 * surprise;
        const claw = [x - px + sign * 0.323 * (1 + 0.2 * stretch), y + sign * jerk * 0.39 + 0.014, z + 0.036];
        const startled = P(7.62, 7.99, 9.95, 10.53) + P(18.28, 18.85, 20.41, 20.99);
        let inner = blend([-sign * 0.28, 1.03 + 0.048 * S(t * 4), 0.15], claw, reach);
        inner = blend(inner, [-sign * 0.36, 1.54 + 0.05 * S(t * 7), 0.38], startled);
        const offer = i ? P(12.22, 12.99, 13.54, 14.27) : P(11, 11.38, 12.46, 13);
        inner = blend(inner, i ? [-0.353, 1.22, 0.563] : [0.176, 1.44, 0.433], offer);
        let outer = blend(
          [sign * 0.315, 1.05 + 0.03 * S(t * 4), 0.27],
          [sign * 0.476, 1.593 + 0.08 * S(14 * t), 0.404],
          insist + startled,
        );
        outer = blend(outer, [sign * 0.22, 1.442, 0.424], soft);
        if (i)
          inner = blend(inner, [-0.372, 1.295 + 0.074 * S(15 * t), 0.445], P(20.87, 21.15, 22.53, 22.78));
        const blink = Math.max(
          ...[
            1.49, 2.82, 4.34, 5.92, 7.75, 8.58, 10.8, 12.31, 13.9, 15.69, 17.54, 19.4, 20.48, 22.36, 23.2,
          ].map((a) => B(a + phase, 0.19)),
        );
        const mood = M(
          [0, 'smile'],
          [1.65, 'idea'],
          [2.32, 'side'],
          [3.17, i ? 'side' : 'smirk'],
          [4.52, i ? 'smirk' : 'side'],
          [5.98, 'worry'],
          [6.39, i ? 'idea' : 'side'],
          [7.06, 'angry'],
          [7.74, 'shock'],
          [8.3, 'worry'],
          [9.29, 'shock'],
          [10.9, 'smile'],
          [11.37, 'relief'],
          [12.64, 'smile'],
          [14.18, 'laugh'],
          [15.33, 'side'],
          [16.28, 'worry'],
          [18.5, 'shock'],
          [19.48, 'freeze'],
          [20.48, 'side'],
          [21, i ? 'shock' : 'side'],
          [22.01, i ? 'worry' : 'smirk'],
          [22.65, i ? 'worry' : 'laugh'],
        );
        actor.act(t, {
          x: px,
          sway,
          bob: heave,
          mood,
          blink,
          voice: speaking * (0.16 + 0.77 * Math.abs(S(t * 16))),
          tilt:
            -sign * (0.081 + 0.104 * focus + 0.126 * soft) +
            0.052 * S(4 * t + i) +
            sign * 0.19 * recoil +
            0.08 * soaked * S(t * 3),
          pitch:
            0.324 -
            0.24 * focus +
            0.18 * stretch -
            0.16 * shock -
            0.69 * launch -
            0.064 * dunk +
            0.018 * soaked +
            0.053 * speaking * S(t * 15) +
            0.04 * S(t * 4 + phase),
          yaw:
            mix(-sign * (0.365 + focus * 0.29 + 0.193 * soft + 0.045 * S(t * 3)), i ? 0.19 : 0.69, dunk) +
            sign * 0.15 * recoil,
          look: mix(-sign * (0.74 + 0.23 * focus), 0.86, dunk),
          wind: 0.21 * stretch + 0.32 * shock + 0.34 * recoil,
          hands: i ? [inner, outer] : [outer, inner],
        });
        stains[i].visible = t > 19.57 + phase * 0.42;
        if (!i) bow.rotation.z = 0.46 + 0.08 * S(5 * t) + 0.2 * recoil;
      }
      return {
        heat: 0.34 + 0.16 * soft - 0.2 * worry,
        bloom: 0.28 + 0.12 * soft,
        exposure: 0.86 - 0.085 * worry + 0.22 * B(19.4, 0.22),
      };
    };
  },
};
