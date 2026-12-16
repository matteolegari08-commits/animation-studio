"""Original stereo score, effects and narration. Run with the authorized second Liam take as argv[1]."""
import sys, subprocess as sp
from pathlib import Path
import numpy as np
from scipy import signal
from scipy.io import wavfile
S=48000
N=40*S
rng=np.random.default_rng(8731)
T=np.arange(N)/S
music,fx,voice=[np.zeros((N,2)) for _ in range(3)]
def clip(x):return np.clip(x,0,1)
def put(bus,t,x,pan=0):
 i=round(S*t);x=x[:N-i]
 bus[i:i+len(x)]+=x[:,None]*np.sqrt([1-pan,1+pan])
def tone(t,f,d,v,end=None,dec=3,attack=.005,pan=0,bus=music,mod=0):
 x=np.arange(int(S*d))/S
 y=(end or f)-f
 a=2*np.pi*(f*x+.5*y*x*x/d+mod*np.sin(29*x))
 put(bus,t,v*np.sin(a)*np.exp(-dec*x/d)*clip(x/attack)*clip((d-x)/.025),pan)
def noise(t,d,v,lo,hi,pan=0,attack=.008,dec=4,bus=fx):
 x=np.arange(int(S*d))/S
 y=signal.sosfilt(signal.butter(3,[lo,hi],fs=S,btype='bandpass',output='sos'),rng.normal(size=x.size))
 put(bus,t,v*y/y.std()*clip(x/attack)*clip((d-x)/.03)*np.exp(-dec*x/d),pan)
def hit(t,v=1):
 tone(t,117,.43,.32*v,32,5,.002,bus=fx)
 noise(t,.35,.135*v,68,335,dec=6);noise(t,.15,.09*v,390,3900,dec=8)
def clock(t,v=1,p=0):
 noise(t,.033,v*.04,2300,8900,p,.001,4)
 tone(t,1628,.081,.06*v,1134,7,.001,p,fx)
 tone(t+.019,622,.073,.043*v,540,6,.001,p,fx)
def energy(a,b,rev):
 d=b-a
 for k in range(40):
  u=(k/40)**.7;clock(a+u*d,.55+.23*u,rev*(u-.5))
 for i in range(4):
  tone(a,130.81*(i+1),d,.027,523.25*(i+1),.3,.24,(i-1.5)*.49,fx,.13)
 noise(a,d,.048,700,4600,0,d*.95,.3)
 hit(b,1.02)
 for i in range(3):tone(b,523.25*2**(i*7/12),1.25,.039,dec=5,pan=.54*(i-1),bus=fx)
# Traffic beds, gliding horn and skidding tires
for p in [-.8,.8]:
 noise(0,32.45,.012,70,410,p,.24,.63);noise(0,32.45,.004,490,3200,p,.4,.92)
for t in [5.4,8.9,14.4,19.32,23.41]:
 noise(t,2.1,.022,90,760,.68*np.sin(t),.95,1.47)
for f in [385,478]:
 tone(0,f,.64,.073,f*.85,2,.002,-.28,fx)
tone(0,142,.76,.158,41,2,.01,-.53,fx)
tone(0,1177,.84,.079,624,2.35,.04,-.2,fx,.72)
noise(0,.84,.084,1380,3800,-.4,.15,2.3)
hit(.306,1.67);hit(1.038,.55)
for i in range(15):
 tone(.33+rng.random()*.56,rng.uniform(1400,5300),.21,.021,dec=9,pan=rng.uniform(-.7,.7),bus=fx)
for t in [.36,1.31,2.25,8.38,12.77,14.59,16.05,17.74,21.32,22.37,28.27,30.05,31.41,33.11,39.76]:clock(t,1.15)
for t in [2.28,29.52,32.71]:
 hit(t,.62);noise(t-.12,.33,.046,550,3400,attack=.105)
energy(2.46,3.8,-1);energy(34,35.9,1)
for t in [4.72,37.1]:
 hit(t,.95);noise(t,.61,.038,240,620,dec=4)
for t in [4.25,10.87,11.55,12.16,28.34,31.68,37.75,38.39,38.91]:
 noise(t,.4,.023,870,5100,attack=.109,dec=2.3)
for t in [1.01,1.31,1.57,19.42,19.94,20.44,20.86,21.37,21.92,22.42,22.75,*np.arange(23,27.42,.217),*np.arange(23.48,29.23,.244)]:
 p=.52*np.sin(14.2*t)
 noise(t,.177,.054,82,241,p,.005,5);noise(t+.023,.113,.028,420,3400,p,.007,4)
 tone(t,129,.12,.064,57,4,.008,p,fx)
for t in [23.07,23.82,24.59,25.25,25.89,26.5,27.06,27.62,28.53,29.74,31.23]:
 noise(t,.32,.034,680,1650,-.22,.11,1.99);noise(t+.315,.275,.023,1450,3280,.13,.114,1.81)
for t in [15.16,16.08,17,17.95,18.93,*np.arange(19.9,23,.743),*np.arange(23.19,28,.493),28.33,29.24,30.34,31.39,32.32]:
 for a in [t,t+.148]:tone(a,84,.26,.154 if a==t else .092,41,5,.021,bus=fx)
# Motif in D minor. Detuned bowed intervals and a ticking ostinato.
def hz(n):return 440*2**((n-69)/12)
for t,d,ch in [(0,4,[26,38,45,53]),(3.83,6.3,[26,38,41,52]),(9.45,5.6,[22,34,41,50]),(14.5,4.9,[25,37,44,52]),(19,4.4,[26,38,45,53]),(22.8,5.3,[22,34,41,50]),(27.89,5,[21,33,40,46]),(35.94,4.1,[26,38,45,52,53])]:
 for n in ch:
  for p in [-.72,.72]:
   tone(t,hz(n)*(1+.003*p),d,.038 if n<40 else .014,dec=1.28,attack=.38,pan=p,mod=.052)
   tone(t,2*hz(n)*(1+.003*p),d,.007,dec=1.44,attack=.53,pan=p)
for t,n in [(3.88,74),(5.4,69),(7.63,70),(9.48,65),(12.69,64),(14.6,62),(16,74),(17.65,73),(19,69),(21.2,65),(27.22,74),(28.29,73),(30,70),(31.29,69),(36.08,62),(37.46,69),(39.55,74)]:
 for f,v in [(1,.049),(2,.015),(3.01,.006),(4.02,.005)]:tone(t,hz(n)*f,2.68,v,dec=4,pan=.45*np.sin(n),attack=.008)
for start,count,period in [(4.1,14,.739),(14.53,20,.42),(22.97,24,.21),(28,9,.49)]:
 for i in range(count):
  n=[38,45,50,53,52,45,49,41][i%8]
  tone(start+i*period,hz(n),period*1.72,.075 if start>22 else .046,dec=5,pan=.26*(-1)**i)
  if start>22:tone(start+i*period,hz(n+12),period*1.21,.026,dec=4,pan=-.45*(-1)**i)
for t,d in [(1.74,.64),(13.37,1.19),(17.92,1.05),(21.13,1.87),(23,4.91),(30.04,2.67)]:
 noise(t,d,.034,330,5600,attack=d*.94,dec=.19,bus=music);tone(t,71,d,.067,162,.15,d*.95)
for bus in [music,fx]:
 dry=bus.copy()
 for lag,weight in [(.067,.098),(.139,.061),(.233,.047),(.39,.022)]:
  k=int(S*lag);bus[k:]+=weight*dry[:-k,::-1]
music*=np.maximum(clip((32.69-T)/.034),clip((T-35.9)/.23))[:,None]
fx*=np.maximum(clip((33.29-T)/.12),clip((T-34)/.025))[:,None]
# Speech cuts measured at quiet gaps, separated for the action beats.
for a,b,dst,rate in [(0,4.01,.37,.878),(4.21,7.63,5.27,.85),(7.75,10.11,10.98,.787),(10.29,14.06,16.15,.82),(14.18,15.675,37.74,.812)]:
 pcm=sp.check_output(['ffmpeg','-v','error','-i',sys.argv[1],'-af',f'atrim=start={a}:end={b},asetpts=PTS-STARTPTS,highpass=f=72,atempo={rate},aresample=48000','-ac','1','-f','f32le','-'])
 x=np.frombuffer(pcm,'<f4').astype(float)
 x*=.141/np.sqrt(np.mean(x*x));x=.83*np.tanh(x/.83)
 put(voice,dst,x);print(round(dst,3),round(dst+len(x)/S,3))
duck=1-.48*clip(signal.fftconvolve(abs(voice[:,0]),np.ones(14400)/950,mode='same'))
mix=voice+duck[:,None]*(music+fx)
mix=np.tanh(mix*1.38)*.927*clip((40-T)/.016)[:,None]
wavfile.write(Path(__file__).with_name('whatiffly003.wav'),S,(mix*32767).astype('<i2'))
