import os,re,sys,base64,json
from pathlib import Path
sys.path.insert(0,'..')
from build import pack
s=pack(False,'whatiffly002')
mods=json.loads(s.split('type="importmap">')[1].split('</script>')[0])['imports']
for key,code in mods.items():
 t=base64.b64decode(code.split(',')[1]).decode()
 for k in mods:
  t=t.replace("'"+k+"'","'./"+k.replace('/','_')+".mjs'")
 if key=='cinema/stage':
  t=t[:t.index('  const renderer =')]+'  const renderer={shadowMap:{}};\n'+t[t.index('  const camera ='):]
  t=t.replace('lens(renderer, W, H)','globalThis.draw').replace('ctx.drawImage(renderer.domElement, 0, 0);','ctx.clearRect(0,0,W,H);')
 Path(key.replace('/','_')+'.mjs').write_text(t)
Path('font.woff2').write_bytes(base64.b64decode(Path('../lilita.woff2.b64').read_bytes()))
body=Path('cinema_lens.mjs').read_text().split('const finish = shader(`')[1].split('`);')[0]
Path('lens.frag').write_text('#version 130\nin vec2 v; uniform sampler2D src,dep,glow,nearGlow;uniform vec2 size,stepUV;uniform float focus,blur,heat,sat,exposure,bloom,vig,threshold;\n'+body)
