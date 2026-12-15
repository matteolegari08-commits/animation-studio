import { ease } from 'core/kit';
// Accept ElevenLabs character alignment or word records (Scribe).
export function align(input, chunk = 2, offset = 0) {
  let q = input.alignment || input.normalized_alignment || input;
  let words = [];
  if (Array.isArray(q.words)) words = q.words.filter((w) => !w.type || w.type === 'word');
  else if (Array.isArray(q.characters)) {
    let current;
    q.characters.forEach((v, i) => {
      if (!v.trim()) {
        current = null;
        return;
      }
      if (!current) {
        current = { text: '', start: q.character_start_times_seconds[i] };
        words.push(current);
      }
      current.text += v;
      current.end = q.character_end_times_seconds[i];
    });
  } else throw Error('Allineamento non riconosciuto');
  if (!Number.isInteger(chunk) || chunk < 1 || !words.length)
    throw Error('Controlla i tempi e la dimensione dei gruppi');
  const cues = [];
  for (let i = 0; i < words.length; i += chunk) {
    const row = words.slice(i, i + chunk);
    const start = row[0].start + offset,
      end = row.at(-1).end + offset;
    if (!Number.isFinite(start + end) || end <= start) throw Error('Timestamp non validi');
    cues.push([start, end, row.map((w) => w.text).join(' '), row.length - 1]);
  }
  return cues;
}
export function captions(ctx, cues, t, style = {}) {
  const row = cues.find(([a, b]) => t >= a && t < b);
  if (!row) return;
  const [start, end, text, highlight = -1, y = style.y ?? 0.654] = row;
  const words = text.toUpperCase().split(' '),
    dt = t - start;
  const pop = 0.9 + 0.1 * ease(0, 0.085, dt) + 0.04 * Math.sin(Math.min(1, dt / 0.19) * Math.PI);
  ctx.save();
  ctx.translate(540, 1920 * y);
  ctx.font = (style.size || 96) + 'px Lilita';
  ctx.lineJoin = 'round';
  ctx.textBaseline = 'middle';
  const w = ctx.measureText(words.join(' ')).width;
  const s = pop * Math.min(1, 865 / w);
  ctx.scale(s, s);
  let x = -w / 2;
  for (let [i, word] of words.entries()) {
    ctx.strokeStyle = '#130e22';
    ctx.lineWidth = 10;
    ctx.strokeText(word, x, 4);
    ctx.strokeText(word, x, 0);
    ctx.fillStyle = highlight === i ? row[5] || '#78e1ff' : '#fffdf7';
    ctx.fillText(word, x, 0);
    x += ctx.measureText(word + ' ').width;
  }
  ctx.restore();
}
