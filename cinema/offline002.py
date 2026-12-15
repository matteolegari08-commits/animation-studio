"""One offline document. Master playback by default, optional live Studio view."""
from pathlib import Path
import base64,sys
from build import pack,C
def b64(b):return base64.b64encode(b).decode('ascii')
def create(movie,output):
    live=pack(C/'episodes/whatiffly002.wav','whatiffly002')
    assert 'cinema/umbra' in live
    doc="""<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' data:; style-src 'unsafe-inline'; frame-src 'self' blob: data:; media-src data:; img-src data:; font-src data:">
<title>Whatiffly 002 · Your Shadow Is Alive</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#0b0b13;color:#fff4e8;font:15px system-ui;display:grid;grid-template-rows:1fr auto;height:100dvh}
main{min-height:0;display:grid;place-items:center;position:relative}
video,iframe{border:0;position:absolute;width:100%;height:100%;object-fit:contain}
footer{padding:10px 16px max(10px,env(safe-area-inset-bottom));display:flex;align-items:center;justify-content:center;gap:14px;background:#151523}
strong{font-size:12px;letter-spacing:1.6px;color:#75efee}
button{color:#fff;border:1px solid #546173;border-radius:22px;background:#262635;font:600 13px system-ui;padding:9px 16px;cursor:pointer}
button:hover{background:#3b374d}
@media(max-width:570px){span{display:none}}
</style>
<main><video loop controls playsinline preload="auto" aria-label="Your Shadow Is Alive" src="data:video/mp4;base64,MOVIE"></video></main>
<footer><strong>WHATIFFLY / 002</strong><span>Your Shadow Is Alive</span><button>Studio 3D</button></footer>
<script>
const player=document.querySelector('video'),button=document.querySelector('button');
let stage;
button.onclick=()=>{
 if(stage){stage.remove();stage=null;player.hidden=false;button.textContent='Studio 3D';return}
 player.pause();player.hidden=true;
 stage=document.createElement('iframe');stage.title='Studio 3D · Click to play or pause';
 stage.setAttribute('sandbox','allow-scripts');
 stage.srcdoc=new TextDecoder().decode(Uint8Array.from(atob('SCENE'),c=>c.charCodeAt(0)));
 document.querySelector('main').appendChild(stage);button.textContent='MP4'
}
</script></html>"""
    output.write_text(doc.replace('MOVIE',b64(movie.read_bytes()),1).replace("'SCENE'","'"+b64(live.encode())+"'"),encoding='utf-8')
if __name__=='__main__':
    movie=Path(sys.argv[1])
    create(movie,movie.with_suffix('.html'))
