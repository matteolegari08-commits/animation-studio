import * as T from 'three';
import { mesh, tex, matte } from 'core/kit';
// A spherical patch follows the head, even in profile. Coordinates in a 768 x 480 atlas.
export function face(head, r, style = {}) {
  const map = tex(768, 480, () => {}),
    c = map.image.getContext('2d');
  const ink = '#141022';
  const surface = mesh(
    head,
    new T.SphereGeometry(r + 0.002, 56, 36, Math.PI / 2 - 1.05, 2.1, 0.94, 1.31),
    matte(0xffffff, { map, transparent: true, depthWrite: false, roughness: 1 }),
  );
  surface.castShadow = false;
  surface.renderOrder = 2;
  function oval(x, y, a, b, color = ink) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, a, b, 0, 0, 7);
    c.fill();
  }
  function stroke(x, y, dx, dy, ex, ey, width = 13, color = ink) {
    c.lineCap = 'round';
    c.lineWidth = width;
    c.strokeStyle = color;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(dx, dy, ex, ey);
    c.stroke();
  }
  return (mood, t, look = 0, blink = 0, voice = 0) => {
    c.clearRect(0, 0, 768, 480);
    if (typeof mood === 'function') mood(c, t);
    else {
      const happy = mood === 'relief' || mood === 'laugh',
        cold = mood === 'freeze',
        nervous = cold || mood === 'worry',
        ah = mood === 'shock';
      for (let sign of [-1, 1]) {
        const x = 384 + sign * 142 * (style.eyeSpacing ?? 1),
          y = 214;
        if (style.blush !== false) {
        oval(x + sign * 57, 292, 55, 24, '#ff746d99');
        for (let k = -1; k <= 1; k++)
          stroke(
            x + sign * 57 + k * 19 - 3,
            299,
            x + sign * 57 + k * 19,
            290,
            x + sign * 57 + k * 19 + 5,
            284,
            5,
            '#ff666090',
          );
        }
        if (happy || blink > 0.76) {
          stroke(x - 45, y + 15, x, y + (happy ? -44 : 22), x + 45, y + 15, 19);
        } else if (cold) {
          stroke(x + sign * 42, 166, x, 194, x - sign * 31, 219, 20);
          stroke(x - sign * 31, 219, x, 218, x + sign * 45, 244, 20);
        } else {
          const px = x + look * 26,
            py = y + (mood === 'idea' ? 14 : 0),
            s = ah ? 1.18 : 1;
          c.save();
          c.translate(px, py);
          c.scale(s*(style.eyeSize??1), s*(style.eyeSize??1) * (1 - blink)*(mood==="side"||mood==="smirk"?.59:1));
          if(style.mascara)oval(0,0,43,69,ink);
          oval(0, 0, 38, 64, style.eyeColor ?? ink);
          if(style.lashes)for(let i=0;i<3;i++)stroke(sign*(22+i*6),-43+i*10,sign*(43+i*5),-58+i*10,sign*(48+i*6),-67+i*12,6);
          oval(-9, -25, 13, 16, 'white');
          oval(12, 21, 6, 8, '#94c2e9');
          c.restore();
        }
        let dy = mood==="side"? (sign===1?-31:29):mood==="smirk"? (sign===1?10:-26):nervous ? -20 : mood === 'angry' ? 28 : mood === 'idea' && sign > 0 ? -23 : -7;
        stroke(x - sign * 43, 132 + dy, x, 101 + dy * 0.5, x + sign * 41, 132, 14*(style.browSize??1),style.browColor??ink);
      }
      if (cold || mood === 'angry') {
        c.save();
        c.translate(384, 340 + Math.sin(42 * t) * (cold?7:1));
        c.beginPath();
        c.roundRect(-103, -31, 206, 62, 24);
        c.fillStyle = '#fffcf0';
        c.fill();
        c.strokeStyle = ink;
        c.lineWidth = 14;
        c.stroke();
        stroke(-98, 0, 0, -8, 98, 1, 7);
        for (let i = -2; i <= 2; i++) stroke(i * 34, -25, i * 34, -2, i * 34, 25, 5);
        c.restore();
      } else if (ah || mood === 'idea' || mood === 'laugh' || voice > 0.1) {
        const wide = happy ? 82 : 34,
          h = 24 + (ah ? 29 : happy ? 16 : 0) + voice * 18;
        oval(384, 337, wide, h);
        oval(384, 337 + h * 0.53, wide * 0.62, h * 0.28, '#ff6974');
      } else if(mood==="side"){stroke(323,338,384,324,441,337,14)} else if(mood==="smirk"){stroke(311,329,395,368,453,289,17)} else if (nervous) {
        stroke(331, 339, 382, 302, 438, 339, 15);
      } else stroke(312, 309, 384, 395, 456, 309, style.lipstick?24:17,style.lipstick?style.lipColor:ink);
      if(style.beard==='mustache'||style.beard==='short'){
        const hair=style.hairColor??'#493023';
        stroke(307,289,340,265,375,282,19,hair);
        stroke(393,282,428,265,461,289,19,hair);
      }
      if(style.beard==='goatee'){
        c.fillStyle=style.hairColor??'#493023';c.beginPath();c.moveTo(334,389);c.quadraticCurveTo(384,408,434,389);c.quadraticCurveTo(430,450,384,465);c.quadraticCurveTo(338,450,334,389);c.fill();
      }
      if(style.beard==='short'){
        const hair=style.hairColor??'#493023';
        c.fillStyle=hair;c.beginPath();c.moveTo(165,300);c.quadraticCurveTo(190,402,384,466);c.quadraticCurveTo(578,402,603,300);c.lineTo(565,315);c.quadraticCurveTo(535,390,384,404);c.quadraticCurveTo(233,390,203,315);c.closePath();c.fill();
      }
    }
    map.needsUpdate = true;
  };
}
