// A small cast and motion test. Reuse an exported Studio style by name, or by ID.
import { character } from 'studio/characters';
import { cafe } from 'cinema/bakery';

export default {
  duration: 1,
  shots: [{ at: 0, eye: [[0, 1.7, 3.8], [0.1, 1.8, 3.65]], aim: [[0, 1.8, 0]], fov: 47, blur: 8 }],
  setup({ scene, player }) {
    const environment = cafe(scene);
    const star = player(scene, character('Prova', { mood: 'smile' }));
    return (t, { pulse }) => {
      environment(t);
      star.act(t, { tilt: 0.1 * Math.sin(t * Math.PI * 2), blink: pulse(0.65, 0.2) }, 'gesture');
    };
  },
};
