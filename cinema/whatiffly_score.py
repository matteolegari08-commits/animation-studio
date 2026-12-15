"""Original 25s stereo score. Run from cinema with the two private WAVs present."""
from whatiffly_sync import tracks
import numpy as np
from scipy.io import wavfile
from scipy import signal
from scipy.ndimage import maximum_filter1d,uniform_filter1d
from time import perf_counter
start=perf_counter()
sr=48000
N=25*sr
rng=np.random.default_rng(8551)
R=rng.uniform
pi=np.pi
sin=np.sin
V,B,F,A=[np.zeros((N,2)) for _ in range(4)]
def clock(d):return np.arange(round(sr*d))/sr
def pan(bus,t,s,p=0):
    i=round(t*sr)
    if i>=N:return
    s=s[:N-i]
    bus[i:i+len(s)]+=s[:,None]*np.sqrt([1-p,1+p])
def band(s,lo,hi):
    return signal.sosfilt(signal.butter(2,[lo,hi],fs=sr,btype="bandpass",output="sos"),s)
def noise(n,lo,hi):
    v=band(rng.standard_normal(n),lo,hi)
    return v/(np.std(v)+1e-8)
def osc(freq):
    return 2*pi*np.cumsum(freq)/sr
def env(u,att,dec):
    return np.minimum(u/att,1)*np.exp(-u/dec)*np.clip((u[-1]-u)/.015,0,1)
def pitch(n):return 440*2**((n-69)/12)
def note(at,key,gain,d,kind='pluck',p=0,bus=B):
    x=clock(d);f=pitch(key);a=2*pi*f*x
    if kind=='bass':
        a+=.29*sin(2*pi*9*x)*np.exp(-18*x)
        s=(sin(a)+.52*sin(2*a)+.24*sin(3*a)*np.exp(-7*x)+.07*sin(5*a))*env(x,.004,d*.48)
    elif kind=='bell':
        s=(sin(a)+.4*sin(3.008*a)*np.exp(-21*x)+.2*sin(5.42*a)*np.exp(-16*x))*env(x,.002,d*.23)
    elif kind=='reed':
        a+=.086*sin(2*pi*5*x)
        s=(sin(a)+.46*sin(3*a)+.12*sin(5*a)+.16*sin(2*a))*env(x,.025,d*.74)
    else:
        s=sum(sin(j*a+.067*sin(2*pi*x*6*j))*np.exp(-x*j*3)/(j**.86) for j in range(1,7))*env(x,.002,d*.79)
        s+=noise(len(x),1200,5200)*.087*env(x,.001,.012)
    pan(bus,at,gain*s,p)
def tap(bus,at,f,g,p=0,dec=.043):
    x=clock(6*dec)
    s=sum(w*sin(2*pi*m*f*x)*np.exp(-x*(j+1)*.52/dec) for j,(m,w) in enumerate([(1,1),(1.528,.48),(2.84,.32),(4.108,.22)]))
    pan(bus,at,g*(s+.41*noise(len(x),440,5200)*np.exp(-160*x))*env(x,.0006,dec),p)
def thud(at,g=1,bus=F,p=0):
    x=clock(.39)
    pan(bus,at,g*(sin(osc(54+144*np.exp(-42*x)))+.28*sin(osc(115+230*np.exp(-35*x)))+.16*noise(len(x),80,590)*np.exp(-25*x))*env(x,.0017,.085),p)
def splash(bus,t,low,hi,d,g,p=0):
    x=clock(d)
    pan(bus,t,noise(len(x),low,hi)*env(x,.002,d*.21)*g,p)
# Swing in D minor. Upright bass, short offbeats and a question/answer in the woodwinds.
bars=[(38,[53,57,60,64]),(43,[53,58,62,69]),(36,[52,58,62,67]),(41,[52,57,60,67]),
      (34,[50,57,60,65]),(40,[50,55,58,62]),(33,[49,55,58,64]),(38,[53,57,60,64]),
      (34,[50,57,60,65]),(33,[49,55,58,64]),(38,[53,57,60,64]),(43,[53,58,62,69]),(33,[49,55,58,64])]
beat=.4
for k,(bass,chord) in enumerate(bars):
    t=beat*4*k
    if 15.9<t<17.5:continue
    for j in range(4):
        u=t+j*beat
        thud(u,.061 if j%2==0 else .024,B)
        note(u,[bass,bass+12,bass+7,bass-1 if k%2 else bass+10][j],.084 if j%2==0 else .054,.35 if j!=3 else .235,'bass')
        splash(B,u+.255,6400,12100,.082,.009,-.31)
        if j%2:
            splash(B,u,1400,6600,.18,.018,.23)
            tap(B,u,510,.052,.23)
        if j in [0,2,3]:
            for n,midi in enumerate(chord):
                note(u+(0 if j==3 else .254)+n*.009,midi,.029,.16 if j<3 else .22,'pluck',-.45+.19*n)
    for j in [1.65,2.65]:splash(B,t+j*beat,3900,11400,.087,.006,.42)
for t,phrase in [(0,[74,77,81]),(2.49,[76,73,69]),(4.79,[69,72,76,77,74]),(7.13,[72,69]),(9.43,[70,74,77]),(12.81,[74,73,69,65]),(15.15,[69,73,76,79]),(17.62,[65,69,72,76]),(20.37,[69,73,76])]:
    for j,k in enumerate(phrase):
        u=t+j*.19
        note(u,k,.047,.245,'reed' if j%2 else 'bell',-.23)
        note(u+.027,k-12,.034,.312,'pluck',.32)
for t,k in [(21.66,65),(22.41,62),(23.14,61)]:
    note(t,k,.059,.37,'pluck',.05)
    note(t,k-24,.062,.386,'bass')
# Room murmur, cutlery and porcelain
for p in [-.82,.77]:
    x=clock(25)
    s=noise(N,140,720)+.27*noise(N,745,1380)
    pan(A,0,s*.005*(1+.18*sin(2*pi*.81*x+p)+.26*sin(x*2.7)),p)
for at in [0.31,2.78,3.54,4.87,5.88,6.52,8.07,9.9,10.75,11.44,13.43,14.01,15.38,17.92,19.86,21.74]:
    p=R(-.88,.88)
    tap(A,at,R(1030,1740),.017,p,.079)
    tap(A,at+R(.065,.19),R(1350,2420),.013,p,.105)
# Weight stamp. Same interval, successive lower fundamentals for Jake.
for i,(frame,key) in enumerate([(43,67),(260,67),(359,63),(479,58),(631,67)]):
    t=frame/30
    note(t,key+7,.124,.29,'bell',-.16,F)
    note(t+.071,key+12,.116,.42,'bell',.16,F)
    x=clock(.355)
    pan(F,t,.176*sin(osc(83+410*np.exp(-x*21)))*env(x,.001,.078))
    thud(t+.053,.28)
def creak(t,d,f,p,g):
    x=clock(d)
    freq=f*(1+.215*sin(10*x)+.046*sin(37*x)+.24*x/d+.009*noise(len(x),27,95))
    phase=osc(freq)
    gate=(.44+.56*(.5+.5*sin(osc(11+6*sin(14*x))))**3)
    s=sum(sin(phase*i+.17*i)*i**(-.87) for i in range(1,8))
    s+=.245*noise(len(x),410,2150)
    pan(F,t,s*gate*g*np.sin(pi*x/d)**.55,p)
    for k in range(int(14*d)):tap(F,t+R(0,d),R(295,825),R(.035,.081),p,.015)
for a in [(1.59,.32,295,.06,.114),(5.4,.46,464,.42,.061),(8.86,.75,361,-.22,.119),(12.08,.94,226,-.23,.149),(16.08,.37,171,-.28,.129),(21.28,1.04,448,.31,.126),(23.67,.26,519,.28,.044)]:creak(*a)
def fracture(t,landing,g,p):
    for k in range(13):
        u=t+R(0,.121)
        splash(F,u,440,8600,R(.024,.139),R(.021,.069)*g,p)
        tap(F,u,R(170,730),R(.043,.142)*g,p,.034)
    splash(F,t,130,1400,.285,.134*g,p)
    thud(t,.34*g,F,p)
    thud(landing,.514*g,F,p)
    splash(F,landing,60,1200,.338,.098*g,p)
    for k in range(18):
        u=landing+R(.011,.62)
        tap(F,u,R(220,911),R(.024,.11)*g*np.exp(landing-u),R(-.71,.71),.038)
for ev in [(1.83,2.127,.71,0),(16.38,16.827,1,-.28),(24.44,24.817,1,.29)]:fracture(*ev)
for at in [12.26,12.42,12.68,16.87,17.26,17.36,17.41,17.69,24.87]:
    tap(F,at,R(748,956),.082,.182,.098)
    tap(F,at+.013,R(1690,1910),.061,-.19,.133)
for t in [2.77,5.87,7.19,13.88,16.24,21.67,22.26]:
    x=clock(.171)
    pan(F,t,noise(len(x),255,1890)*.021*np.sin(pi*x/x[-1])**3,.09)
# A restrained change in width for dialogue and a very short room tail.
for t,z in tracks():
    s=band(z,75,16500)
    s*=.121/np.std(s)
    n=round(.007*sr)
    s[:n]*=np.linspace(0,1,n);s[-n:]*=np.linspace(1,0,n)
    pan(V,t,.475*np.tanh(s/.422),.05 if t in [5.97,18.61] else -.028 if t>7 else 0)
def room(audio,level):
    for j in range(2):
        x=clock(.36)
        ir=noise(len(x),170,6900)*np.exp(-x*18)*(x>.019)
        ir*=level/np.linalg.norm(ir)
        audio[:,j]+=signal.fftconvolve(audio[:,j],ir)[:N]
for bus,value in [(B,.18),(V,.063),(F,.127)]:room(bus,value)
duck=uniform_filter1d(np.clip(maximum_filter1d(abs(V[:,0]),14800)*3.95,0,1),7000)
sil=np.interp(clock(25),[0,23.72,23.94,24.439,24.45,25],[1,1,.026,.026,1,1])[:,None]
bg=(A+B*(1-.45*duck[:,None])*.83+F*(1-.44*duck[:,None]))*sil
for t,z in tracks():
    i=round(sr*t)
    print(round(t,2),'voice/background dB',round(20*np.log10(np.std(V[i:i+len(z)])/np.std(bg[i:i+len(z)])),2))
mix=V+bg
out=.795*np.tanh(mix*1.72/.795)
out[-48:]*=np.linspace(1,0,48)[:,None]
wavfile.write('episodes/whatiffly001.wav',sr,np.round(out*32767).astype('<i2'))
print('mix seconds',perf_counter()-start)
