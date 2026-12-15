"""Original 48 kHz score and Foley for Fuga al sale. No online dependencies.
python fuga_score.py path/to/nenneri-take2.mp3
Alternatively: python fuga_score.py --from-html Fuga-al-sale.html
"""
import sys, subprocess, re, base64
from pathlib import Path
import numpy as np
from scipy import signal
from scipy.io import wavfile

OUT = Path(__file__).parent / 'episodes' / 'fuga.wav'
SR = 48000
if sys.argv[1] == '--from-html':
    data = re.search(rb'data:audio/wav;base64,([A-Za-z0-9+/=]+)', Path(sys.argv[2]).read_bytes())
    OUT.write_bytes(base64.b64decode(data[1]))
    assert wavfile.read(OUT, mmap=True)[1].shape == (SR*25,2)
    sys.exit()

# Nenneri take 2. Cuts are in the pauses identified on the original recording.
cuts = [[0,0.12],[4.1,0.5],[10.78,0.86],[12.8,1.23],[14.93,1.57],[16.51,2.06],[18.38,2.38],[20.13,2.93]]
v = np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',sys.argv[1],
    '-af','highpass=f=78,acompressor=threshold=0.075:ratio=2.8:attack=4:release=90:makeup=2.85',
    '-ar', str(SR),'-ac','1','-f','f32le','-']),'<f4')
if not 21.20 < len(v)/SR < 21.4:
    raise ValueError('This edit uses take 2 (21.28 s). Use --from-html for the delivered mix.')
music, fx, speech = np.zeros((3,SR*25,2))
random = np.random.default_rng(551)
tau = 2*np.pi
def time(d): return np.arange(round(d*SR))/SR
def hz(note): return 440*2**((note-69)/12)
def wave(freq): return np.sin((tau/SR)*np.cumsum(freq))
def env(t, a=.005, r=.021): return np.minimum(1,t/a)*np.clip((t[-1]-t)/r,0,1)
def add(track,at,b,amp=1,pan=0):
    i=round(at*SR)
    n=min(len(b),len(track)-i)
    if n<=0: return
    p=np.asarray(pan) if np.isscalar(pan) else pan[:n]
    track[i:i+n,0]+=b[:n]*amp*np.sqrt(1-p)
    track[i:i+n,1]+=b[:n]*amp*np.sqrt(1+p)
def noise(t,lo,hi):
    a=signal.sosfilt(signal.butter(2,[lo,hi],fs=SR,btype='bandpass',output='sos'),random.normal(size=len(t)))
    return a/np.std(a)
for j,(start,offset) in enumerate(cuts):
    stop = cuts[j+1][0] if j+1<len(cuts) else len(v)/SR
    line=v[round(start*SR):round(stop*SR)]
    t=np.arange(len(line))/SR
    level=[1,1,1,1,.93,1.42,1.12,1][j]
    add(speech,start+offset,line*env(t,.0015,.008),level)
    if j==4:
        for i in [1,2]: add(speech,start+offset+i*.118,line,.132/i,(-1)**i*.58)
# A minor-key chase in 4/4. The octave bass answers the siren, then drops
# out under the whisper. A diminished brass chord introduces the last shot.
beat=60/144
def pluck(at,n,d,a,p=0,low=False):
    t=time(d)
    f=hz(n)
    phase=tau*t*f
    if low:
        b=np.tanh(1.47*np.sin(phase)+.62*np.sin(phase*2)+.32*np.sin(phase*3))*np.exp(-3.9*t)
    else:
        b=np.sin(phase+2.3*np.exp(-25*t)*np.sin(2*phase))+.32*np.sin(phase*1.005)+.12*np.sin(3*phase)
        b*=np.exp(-7.3*t)
    add(music,at,b*env(t),a,p)
    if not low: add(music,at+beat*.75,b*env(t),a*.19,-p)
def kick(at,a):
    t=time(.34)
    add(music,at,(wave(46+144*np.exp(-33*t))+.1*noise(t,2200,6400)*np.exp(-97*t))*env(t,.0009)*np.exp(-12*t),a)
def clap(at,a):
    t=time(.225)
    b=.63*noise(t,1050,7600)+.35*wave(173+136*np.exp(-44*t))
    add(music,at,b*np.exp(-18*t)*env(t,.0006),a)
    add(music,at+.013,b*np.exp(-25*t)*env(t,.0006),a*.41,.37)
chords=[(30,[61,66,69,73]),(26,[62,66,69,73]),(33,[61,64,69,76]),(28,[59,64,68,71])]
for bar in range(11):
    r,notes=chords[bar%4]
    start=beat*4*bar
    if bar==10: continue
    for i in range(8):
        at=start+i*.5*beat
        if 2.72<at<3.86 or 13.9<at<14.18: continue
        pluck(at,r+[0,12,0,12,0,7,12,0][i],beat*.47,.103 if i%2==0 else .069,0,True)
        if i%2 or 3<=bar<=8:
            pluck(at,notes[[1,0,2,1,3,2,1,0][i]],.267,.027 if i%2 else .019,.48*(-1)**i)
        if i%2==0: kick(at,.185 if i!=6 else .134)
        if i in (2,6): clap(at,.069)
        t=time(.094)
        add(music,at,noise(t,6500,11600)*np.exp(-t*(38 if i%2 else 71))*env(t,.001),.023 if i%2 else .011,.45*(-1)**i)
    for k,n in enumerate(notes):
        t=time(4*beat);a=tau*hz(n-12)*t
        pad=(np.sin(a)+.43*np.sin(2.003*a)+.24*np.sin(2.992*a))*(.62-.31*np.cos(tau*t/beat))
        add(music,start,pad*env(t,.12,.19),.018,(-1)**k*.6)
for i,n in enumerate([78,76,73,69,71,73,76,73]):
    pluck(6.03+i*beat/2,n,.42,.028,.23*(-1)**i)
# Engine, tyres and slipstream.
t=time(25)
rpm=np.interp(t,[0,1.39,1.42,3.04,3.13,5.6,6.45,8.62,8.8,11.86,13.43,13.9,17,18.42,21,24,25],
               [119,172,78,133,98,118,223,285,112,148,220,132,101,83,60,106,210])
phase=tau*np.cumsum(rpm+2.6*np.sin(t*21))/SR
engine=np.tanh(np.sin(phase)+.55*np.sin(2*phase)+.28*np.sin(3*phase)+.28*np.sin(phase*1.505))
level=np.interp(t,[0,1,1.42,2.7,3.04,4.52,5.78,6.27,8.63,9.12,12,13.28,14.7,16.3,18.4,20.67,22.9,24.38,24.5,25],
                 [.063,.03,.072,.054,.021,.022,.035,.086,.051,.035,.04,.063,.029,.017,.002,.001,.025,.02,.08,.07])
add(fx,0,engine*level*env(t),1,.25*np.sin(t*1.55))
for s in (-1,1):
    add(fx,0,noise(t,280,2300)*level*env(t)*.235,1,.83*s)
for at,d,a in [(1.26,1.74,.026),(7.98,5.96,.034),(14,.74,.012),(24.47,.53,.019)]:
    u=time(d)
    glide=1/(1+np.exp(13*(u-5.09)))
    tone=wave((665+165*np.tanh(2.6*np.sin(u*11.9)))*(1 if at!=7.98 else .83+.22*glide))
    b=(tone+.16*tone**3)*env(u,.26,.42)
    add(fx,at,b,a,-.31)
def rush(at,d,a,side):
    u=time(d);x=u/d
    b=noise(u,110,1740)+.3*noise(u,3000,7200)+1.2*wave(391-316*x)
    add(fx,at,b*np.sin(np.pi*x)**4,a,side*(2*x-1))
for k,at in enumerate([.0,1.18,2.78,4.5,5.63,6.34,8.34,9.54,11.43,12.58,13.47,14.89,16.4,18.10,20.32,22.91,24.16]):
    rush(at,.57 if at!=12.58 else .93,.063 if at in (5.63,12.58,24.16) else .032,(-1)**k*.93)
for at,n in [(3.1,510),(3.23,805),(4.9,402),(14.53,650),(18.65,520),(19.52,295)]:
    u=time(.17)
    add(fx,at,wave(n*(1+.68*np.exp(-32*u)))*np.exp(-22*u)*env(u,.001),.081,.38)
u=time(2.73)
add(fx,5.88,(noise(u,323,1790)*.49+wave(360+597*(1-np.exp(-2.2*u)))*.32)*env(u,.28,.66),.063,.31)
# Air gap, heartbeat, coarse crystals, heavy footsteps and finale.
for at in [18.42,18.69,19.59,19.82,20.65,21.27,21.88,22.45,23.22,23.78,24.43]:
    u=time(.56)
    a=.096 if at<20 else .19
    add(fx,at,(wave(42+72*np.exp(-24*u))+.39*noise(u,50,315))*np.exp(-7.5*u)*env(u,.002),a)
    if at<20: continue
    for i in range(15):
        u=time(.041)
        add(fx,at+random.random()*.32,noise(u,2050,9740)*np.exp(-97*u)*env(u,.0004),random.uniform(.012,.036),random.uniform(-.72,.72))
for start,notes in [(20.67,[30,42,49,57]),(21.86,[29,41,48,56]),(23.23,[30,42,48,57]),(24.47,[30,49,54,61,69])]:
    for k,n in enumerate(notes):
        u=time(1.04)
        ph=tau*hz(n)*(u+.003*np.sin(7*u))
        b=np.tanh(1.3*np.sin(ph)+.62*np.sin(2*ph)+.37*np.sin(3*ph))
        add(music,start,b*env(u,.042,.237)*np.exp(-1.6*u),.065 if k==0 else .032,.19*(-1)**k)
for at,n in [(24.46,78),(24.58,81),(24.7,85)]: pluck(at,n,.23,.062)
# Sidechain and soft clipping, then a short common fade to avoid clicks.
from scipy.ndimage import maximum_filter1d
duck=maximum_filter1d(np.abs(speech[:,0]),size=5200)
duck=signal.sosfilt(signal.butter(2,9,fs=SR,output='sos'),np.minimum(1,duck*3.1))
mix=speech+(music+.91*fx)*(1-.4*duck[:,None])
out=.852*np.tanh(mix*1.42)*env(t,.004,.046)[:,None]
wavfile.write(OUT,SR,np.round(out*32767).astype('<i2'))
