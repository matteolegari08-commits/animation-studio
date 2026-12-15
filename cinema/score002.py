"""Your Shadow Is Alive. Private line files 00.wav ... 10.wav can replace the guide."""
from pathlib import Path
import numpy as np
from scipy.signal import butter,sosfilt,resample
from scipy.io import wavfile
import json,subprocess,tempfile
base=Path(__file__).parent/'episodes'
fs=48000
bus=np.zeros((fs*40,2))
voice=np.zeros_like(bus)
rng=np.random.default_rng(208)
pi=np.pi

def time(d):return np.arange(int(d*fs))/fs
def add(t,x,pan=0,target=bus):
    n=round(fs*t)
    m=min(len(x),len(target)-n)
    if m>0: target[n:n+m]+=x[:m,None]*np.sqrt([1-pan,1+pan])
def hz(note):return 440*2**((note-69)/12)
def wave(t,f):return np.sin(2*pi*t*f)
def noise(t,d,vol,lo,hi,pan=0,reverse=False):
    a=time(d)
    x=sosfilt(butter(2,[lo,hi],fs=fs,btype='bandpass',output='sos'),rng.normal(size=len(a)))
    x=x/np.std(x)*vol*np.exp(-a*5/d)*np.minimum(1,1100*a)
    add(t,x[::-1] if reverse else x,pan)
def bend(t,f,g,d,v,pan=0,dec=3):
    a=time(d)
    x=wave(a,f+(g-f)*a/(2*d))*v*np.minimum(1,410*a)*np.exp(-dec*a/d)
    add(t,x,pan)
def pluck(t,n,v,d=.49,pan=0):
    a=time(d);f=hz(n)
    x=(wave(a,f)+.42*wave(a,2.01*f)+.19*wave(a,3*f)+.12*wave(a,4.2*f))*v
    x*=np.exp(-5*a/d)*np.minimum(1,650*a)
    add(t,x,pan);add(t+.117,x*.16,-pan)
def hit(t,v):
    a=time(.45);add(t,(wave(a,50)+.6*wave(a,103))*np.exp(-11*a)*v)
    bend(t,168,34,.135,v)
    noise(t,.142,v*.38,75,1800)
def air(t,d,v):
    noise(t,d*.46,v,200,2300,-.52,True);noise(t+.46*d,d*.54,v,80,1550,.52)
def step(t,i,v=.065):
    p=.24*(-1)**i
    noise(t,.102,v,125,880,p);noise(t+.044,.082,v*.61,1600,6200,p)
    bend(t,114,64,.1,v*.9,p)

# Pizzicato / celesta theme, broken off by the refusal.
motif=[74,77,81,79,77,74,69,72,76,79,82,81]
for n in range(30):
    t=n*.5
    if n in [9,10,15,16,24,25,29]:continue
    root=[38,38,43,45,38,38,43,45][n//2%8]
    pluck(t,root+(n%2)*7,.081,.43,-.1)
    if n%4!=3:
        pluck(t+.24,motif[n%12],.049,.4,.32)
        pluck(t+.24,motif[n%12]-12,.035,.28,-.38)
    if n%4==2:pluck(t+.382,motif[(n+1)%12],.039,.26,-.24)
    if n<9 or n>18:noise(t+.26,.12,.016,6300,10800,.38)
for i in range(11):step(.13+.5*i,i)
for t in [.38,1.37,2.37,3.4,36.16,37.16]:
    bend(t,1550,2310,.112,.018,.62);bend(t+.138,2210,1620,.19,.014,.61)
bend(4.09,636,78,.57,.082,dec=1.6);noise(4.13,.37,.056,221,5100)
for t in [7.71,12.09]:
    air(t-.1,.22,.038);hit(t+.11,.098);pluck(t+.125,50,.09,.38)
for t in [9.92,10.86,12.04]:
    bend(t,176,655,.362,.063,.12,1.1);bend(t+.37,391,79,.299,.064)
    noise(t,.55,.03,415,1302,reverse=True)
for n in [0,1,2]:pluck(13.13+n*.16,72-3*n,.052)
# The same minor third, stretched and then accelerated.
for i,(t,d,n) in enumerate([(14.72,6.69,38),(15.11,5.97,39),(16.43,4.3,50),(20.53,7.6,33),(21,7,40),(27.92,7.91,38),(31.21,4.8,39)]):
    a=time(d);f=hz(n)
    env=np.sin(pi*a/d)**.65
    for s in [-1,1]:
        add(t,env*(wave(a,f+s*.53)+.4*wave(a,2.01*f)+.23*wave(a,3.99*f))*.032,s*.65)
air(15.15,3.42,.054);hit(17.91,.198)
for i in range(33):
    t=15.59+i*.068
    bend(t,218+35*i,115+14*i,.107,.018,np.sin(i)*.67)
for t in [18.38,19.5,20.51,32.04,33.42]:
    hit(t,.137);hit(t+.202,.067)
for i in range(28):
    t=21+i*.25
    step(t+.056,i,.096)
    pluck(t,[38,45,50,53,39,46,51,54][i%8],.087,.39,.2)
    if i%2==0: hit(t,.135)
    if i%4==3:air(t-.12,.33,.041)
    a=time(.209);f=hz([62,65,69,72,63,66,69,73][i%8])
    add(t,np.sin(pi*a/.209)*sum(wave(a,f*j)/j for j in range(1,7))*.033,-.31)
for t in [21,23.1,24.1,25.67,27.4]:air(t-.14,.314,.055)
air(28.1,.61,.077);hit(28.74,.291);noise(28.74,.397,.109,91,439)
for i,t in enumerate([29.63,29.97,30.31]):
    noise(t,.072,.118,1100,6730);noise(t+.048,.052,.09,250,1010)
    pluck(t+.032,81+i*3,.068,.62,(i-1)*.52)
    bend(t+.05,100,100,4.1,.012)
noise(32.4,1.7,.057,96,1060,reverse=True);air(33.91,.51,.133)
hit(34.34,.32);bend(34.3,151,35,1.53,.145,0,.72)
for i in range(12):bend(34.51+.067*i,575+29*i,1386+i*30,.63,.015,np.sin(i))
noise(35.22,.574,.071,100,4110,reverse=True)
for i in range(8):
    t=36+i*.5;pluck(t,38+7*(i%2),.079);step(t+.13,i)
    pluck(t+.24,motif[i],.051,.47,.29)
for t in [38.89,39.17,39.52,39.71]:noise(t,.15,.058,170,660);bend(t,143,78,.11,.075)
hit(39.82,.152)

lines=json.loads((base/'whatiffly002.json').read_text())['dialogue']
def read_line(i,l):
    path=base/'private-002'/('%02d.wav'%i)
    with tempfile.TemporaryDirectory() as d:
        if path.exists():args=['-i',str(path)]
        else:
            guide=Path(d)/'guide.txt';guide.write_text(l['text'])
            args=['-f','lavfi','-i','flite=textfile='+str(guide)+':voice=rms']
        x=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error',*args,'-ar','48000','-ac','1','-f','f32le','-']),'<f4').copy()
        idx=np.where(abs(x)>.008)[0]
        x=x[max(0,idx[0]-960):idx[-1]+721]
        dur=l['end']-l['start']-.05
        scale=[1.035,1.125,1.08,1.04,1.15,1.05,1.15,1.095,.79,1.01,1.16][i] if not path.exists() else (1 if i!=8 else .84)
        if i==10:scale=max(scale,len(x)/(dur*fs))
        x=resample(x,int(len(x)/scale))
        speed=max(.82,len(x)/fs/dur)
        x=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-f','f32le','-ar','48000','-ac','1','-i','-','-af','atempo=%.5f,highpass=f=88,equalizer=f=2900:width_type=o:width=1:g=2'%speed,'-f','f32le','-'],input=x.astype('<f4').tobytes()),'<f4')
        x=np.tanh(.148*x/np.sqrt(np.mean(x*x)))
        print(i,round(len(x)/fs,3),round(dur,2),path.exists())
        return x
for i,l in enumerate(lines):
    t=l['start']+.025
    x=read_line(i,l)
    if i in (8,10):
        if i==10:x=sosfilt(butter(2,1970,fs=fs,output='sos'),x)
        for k in range(4):add(t+.076*(k+1),x*.27*.69**k,(-1)**k*.6,voice)
        if i==8:add(t,resample(x,int(len(x)*1.074))*.46,.25,voice)
    add(t,x*.98,0,voice)
    for k in range(4):add(t+.038+.019*k,x*.068*.79**k,(-1)**k*.71,voice)
    a=time(len(x)/fs+.16)
    n=int(t*fs)
    v=1-.39*np.minimum(1,a*34)*np.minimum(1,(a[-1]-a)*6)
    bus[n:n+len(a)]*=v[:len(bus[n:n+len(a)]),None]
mix=bus+voice
mix[-1440:]*=np.linspace(1,0,1440)[:,None]
mix=.9*np.tanh(1.43*mix)
wavfile.write(base/'whatiffly002.wav',fs,(mix*32767).astype('<i2'))
