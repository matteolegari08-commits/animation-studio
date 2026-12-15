"""Regression checks for the episode and the two asset panels. Run from cinema."""
import os, re, base64, json, time, sys, threading
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from pathlib import Path
from playwright.sync_api import sync_playwright
from build import C
from render import cache
from build import pack
name='whatiffly001'
out=C/'outputs'/name
src=C/'episodes'/(name+'.js')
def subtitles():
    from ast import literal_eval
    lines=literal_eval('['+src.read_text().split('const lines=[')[1].split('];')[0]+']')
    assert all(0<=a<b<=25 for a,b,_ in lines)
    assert all(b<=c for (_,b,_),(c,_,_) in zip(lines,lines[1:]))
    def stamp(t):
        ms=round(t*1000)
        return '00:00:%02d,%03d'%(ms//1000,ms%1000)
    src.with_suffix('.srt').write_text(''.join(f'{i}\n{stamp(a)} --> {stamp(b)}\n{txt}\n\n' for i,(a,b,txt) in enumerate(lines,1)),encoding='utf-8')
    print(len(lines),'cues',sum(len(txt.split()) for a,b,txt in lines),'words')
class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(C.parent),**kwargs)
    def log_message(self,*a):pass
def panels(browser):
    server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url='http://127.0.0.1:%s/cinema/'%server.server_port
    ids=['whatiffly-'+n+'-v1' for n in ('jake','mia','chair','trattoria','dinner')]
    for panel in ['library','production']:
        page=browser.new_page()
        errors=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.on("response", lambda r:print("Missing resource",r.status,r.url) if r.status>=400 else None)
        page.goto(url+panel+'.html')
        page.wait_for_function('document.querySelector("#status").textContent!=="Caricamento…"',timeout=45000)
        print(panel,page.inner_text("#status"));assert page.inner_text("#status")=="Pronto"
        if panel=='library':
            for key in ids:
                page.select_option('#asset',key)
                page.wait_for_function('id=>document.querySelector("#code").textContent.includes(id)',arg=key,timeout=15000)
                assert page.inner_text('#status')=='Pronto'
                print(panel,key,'ready',flush=True)
        else:
            spec=dict(duration=4,assets=[dict(id=str(i),type=key,position=[[-1,1,-1,0,0][i],0,0]) for i,key in enumerate(ids)],shots=[dict(at=0,eye=[[0,2,9]],aim=[[0,1.3,0]],fov=39)])
            page.evaluate("""s=>{document.querySelector('#spec').value=JSON.stringify(s);document.querySelector('#status').textContent='...';document.querySelector('#build').click()}""",spec)
            page.wait_for_function("!document.querySelector('#build').disabled")
            assert page.inner_text('#status')=='Pronto',page.inner_text('#status')
            assert page.locator('#seek').get_attribute('max')=='4'
            print(panel,'ready',ids)
        assert not errors,errors
        page.close()
    server.shutdown()
def offline(browser,compare=False):
    html=out/'preview.html'
    assert base64.b64decode(re.search('audio/wav;base64,([^"]+)',html.read_text()).group(1))==src.with_suffix('.wav').read_bytes()
    folder=cache(1080,pack(False,name))
    ctx=browser.new_context(offline=True)
    page=ctx.new_page()
    errors=[];web=[]
    page.on('pageerror',lambda e:errors.append(str(e)[:200]))
    page.on('request',lambda r:web.append(r.url[:100]) if r.url.startswith('http') else None)
    page.goto(html.as_uri()+('?w=1080' if compare else '?w=360'))
    page.wait_for_function('window.readyCAE===true')
    assert page.evaluate('DURATION===25 && document.querySelector("audio").duration===25')
    page.keyboard.press('Space')
    page.wait_for_function('document.querySelector("audio").currentTime>.28')
    page.keyboard.press('Space')
    assert page.evaluate('document.querySelector("audio").paused')
    print('play/pause, 25s, embedded WAV ok')
    if compare:
        for i in [0,43,117,185,260,359,399,479,496,516,550,616,631,703,748]:
            jpg=page.evaluate("i=>renderAt(i/30).toDataURL('image/jpeg',.98).split(',')[1]",i)
            assert base64.b64decode(jpg)==(folder/f'{i:04d}.jpg').read_bytes(),i
            print('match',i,flush=True)
    else:
        page.evaluate(r"""()=>{window.readout=[];const proto=CanvasRenderingContext2D.prototype,draw=proto.fillText;proto.fillText=function(txt,...rest){if(this.canvas===document.querySelector('canvas')&&/^\d+$/.test(txt))readout.push(+txt);return draw.call(this,txt,...rest)}}""")
        for frame,values in [(0,[60]),(42,[60]),(43,[120]),(110,[60,60]),(259,[60]),(260,[120]),(358,[120]),(359,[240]),(478,[240]),(479,[480]),(630,[60]),(631,[120]),(681,[480]),(749,[120])]:
            result=page.evaluate("i=>{readout=[];renderAt(i/30);return readout}",frame)
            print(frame,result,flush=True)
            assert values==result,(frame,result,values)
    assert not errors and not web,(errors,web)
    print('no external requests or JS errors')
    ctx.close()
if __name__=='__main__':
    subtitles()
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CAE_BROWSER'),args=['--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
        if 'panels' in sys.argv:panels(browser)
        if 'offline' in sys.argv:offline(browser)
        if 'compare' in sys.argv:offline(browser,True)
        browser.close()
