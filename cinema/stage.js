import * as T from 'three';
import { V, put, mix, ease } from 'core/kit';
import { stickman } from 'actors/stickman';
import { dynamicPose, clips } from 'actors/animations';
import { lens, director } from 'cinema/lens';
import { captions } from 'cinema/captions';

// All time functions use seconds and do not depend on the previously rendered frame.
export function beat(t) {
  const ramp = (a, b) => ease(a, b, t);
  const hold = (a, b, c, d) => ramp(a, b) * (1 - ramp(c, d));
  const pulse = (a, len = 0.25) => hold(a, a + len * 0.34, a + len * 0.38, a + len);
  const step = (...pairs) => pairs.findLast(([s]) => s <= t)?.[1];
  const keys = (...pairs) => {
    const i = pairs.findLastIndex(([s]) => s <= t);
    if (i < 0) return pairs[0][1];
    if (i === pairs.length - 1) return pairs[i][1];
    const [a, x] = pairs[i],
      [b, y] = pairs[i + 1],
      u = ramp(a, b);
    return Array.isArray(x) ? x.map((v, j) => mix(v, y[j], u)) : mix(x, y, u);
  };
  return { ramp, hold, pulse, step, keys };
}
export function player(parent, style = {}, seed = 0) {
  const rig = stickman(parent, style);
  return {
    ...rig,
    act(t, overrides, clip = 'idle') {
      const pose = dynamicPose(clip, t % (clips[clip]?.duration ?? 3), style, { clock: t, natural: 0.32, seed, override: overrides });
      rig.pose(t, pose);
    },
  };
}
export function stage(canvas, film, W) {
  const H = Math.round((W * 16) / 9);
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d', { alpha: false });
  const renderer = new T.WebGLRenderer({ powerPreference: 'high-performance', preserveDrawingBuffer: true });
  renderer.setSize(W, H, false);
  renderer.setOpaqueSort((a, b) => a.renderOrder - b.renderOrder || a.z - b.z || a.id - b.id);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const camera = new T.PerspectiveCamera(42, W / H, 0.05, 60),
    scene = new T.Scene();
  scene.background = new T.Color('#132346');
  scene.fog = new T.FogExp2(0x58446b, 0.043);
  const hemi = put(scene, new T.HemisphereLight(0xbfcdfb, 0xcd8bad, 1.15));
  const key = put(scene, new T.DirectionalLight(0xffdcaf, 2.25), -2.6, 5.1, 3.8);
  key.target = put(scene, new T.Object3D(), 0, 1.35, 0.2);
  key.castShadow = true;
  key.shadow.mapSize.set(W >= 800 ? 1536 : 1024, W >= 800 ? 1536 : 1024);
  Object.assign(key.shadow.camera, { left: -2.75, right: 2.75, top: 2.6, bottom: -2.6, near: 0.1, far: 12 });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.normalBias = 0.006;
  key.shadow.bias = -0.00022;
  const rim = put(scene, new T.DirectionalLight(0x66ceff, 3.8), 2.6, 2, -3);
  const fill = put(scene, new T.PointLight(0xffb779, 1.31, 4), 1.25, 2.6, 1.2);
  const tick = film.setup({ scene, hemi, rim, key, fill, player });
  const frame = director(camera, film.shots, film.duration),
    draw = lens(renderer, W, H);
  function renderAt(time) {
    const t = T.MathUtils.clamp(time, 0, film.duration);
    const grade = tick(t, beat(t)),
      optics = frame(t);
    draw(scene, camera, {
      heat: 0.34,
      bloom: 0.28,
      sat: 1.1,
      exposure: 0.86,
      vig: 0.41,
      ...optics,
      ...grade,
    });
    ctx.drawImage(renderer.domElement, 0, 0);
    ctx.save();
    ctx.scale(W / 1080, H / 1920);
    film.overlay?.(ctx, t);
    captions(ctx, film.cues || [], t, { size: 96 });
    ctx.restore();
    return canvas;
  }
  return { renderAt, scene, renderer, camera };
}
