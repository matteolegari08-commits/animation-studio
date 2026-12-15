import { stage } from 'cinema/stage';
import film from 'episode';
const q = new URLSearchParams(location.search);
await document.fonts.load('90px Lilita');
await film.preload?.();
const api = stage(document.querySelector('canvas'), film, Math.max(180, Math.min(2160, +q.get('w') || 360)));
const audio = document.querySelector('audio');
let id = 0;
function stop() {
  cancelAnimationFrame(id);
  id = 0;
  audio?.pause();
}
function renderAt(t) {
  stop();
  return api.renderAt(t);
}
async function play() {
  if (id) {
    stop();
    return;
  }
  const start = performance.now();
  if (audio) await audio.play();
  function loop(now) {
    api.renderAt((audio ? audio.currentTime : (now - start) / 1000) % film.duration);
    id = requestAnimationFrame(loop);
  }
  id = requestAnimationFrame(loop);
}
Object.assign(window, { studioFilm: api, renderAt, DURATION: film.duration, play });
renderAt(+q.get('t') || 0);
document.querySelector('canvas').onclick = play;
window.onkeydown = (e) => {
  if (e.code === 'Space') {
    e.preventDefault();
    play();
  }
};
window.readyCAE = true;
