"""Run in cinema with python episodes/price-mix.py path/to/liam.mp3"""
import sys, subprocess, numpy as np
from scipy.io.wavfile import write
from scipy.signal import butter,sosfilt
sr=48000
def clip(a,b,speed):
 return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',sys.argv[1],'-af',f'atrim=start={a}:end={b},asetpts=PTS-STARTPTS,atempo={speed}','-ar','48000','-ac','1','-f','f32le','-']),'<f4')
voice=np.zeros(sr*30)
for a,b,d,s in [(0,3.985,0,1.29),(4.25,8.08,3.08,1.01),(8.36,11.86,7,.965),(12.04,15.87,11,.99),(16.075,20.18,15,1.04),(20.42,23.58,19,.93),(23.82,27.28,23,.95),(27.66,29.88,27.1,.94)]:
 v=clip(a,b,s);voice[round(sr*d):round(sr*d)+len(v)]=v
voice*=.105/np.sqrt(np.mean(voice**2))
rng=np.random.default_rng(42)
bed=np.zeros((len(voice),2))
def note(at,d,f,g,dec=2,pan=0,attack=.012,end=None,noise=0):
 i=round(at*sr);t=np.arange(min(round(sr*d),len(voice)-i))/sr
 env=np.minimum(1,t/attack)*np.exp(-dec*t/d)*np.clip((d-t)/.03,0,1)
 if noise:
  x=sosfilt(butter(2,[f,noise],fs=sr,btype='band',output='sos'),rng.normal(size=len(t)))
  x=x/np.std(x)
 else:x=np.sin(2*np.pi*(f*t+((end or f)-f)*t*t/(2*d)))
 bed[i:i+len(t)]+=np.outer(g*x*env,[1-pan,1+pan])
# Pulsing strings, glass overtones and a climbing bass line.
for k in range(2):note(0,29.97,160,.003,.12,.7*(-1)**k,.12,noise=1700)
for j,f in enumerate([55,65.406,73.416,87.307,82.407,98,110,146.83]):
 at=[0,3,7,11,15,19,23,27][j]
 d=3 if j in [0,7] else 4
 for r in [1,1.5,2,2.52,3.003,4.004]:
  for s in [-1,1]:note(at,d+.17,f*r*(1+s*.0018),.021/r**.68,.67,.46*s,.46)
 for i in range(d*4):
  t=at+i*.25
  if t>29.55:break
  if i%2==0 or j>=4:
   k=[4,6,8,9,12,9,8,6][i%8]
   note(t,.68,f*k,.011+.001*j,4,.28*(-1)**i)
   note(t,.84,2.001*f*k,.004,5,-.35)
  if i%4==0 or j>3 and i%2==0:
   note(t,.34,107,.069,5,end=33)
   note(t+.03,.09,1600,.008,6,-.26,noise=6800)
for a in [.58,1.28,2.08,2.97,5.51,9.74,13.74,17.74,21.74,26.24,29]:
 note(a,.31,161,.154,6,0,.002,42)
 note(a,.12,230,.055,6,.2,.002,noise=2800)
 note(a+.04,.41,880,.018,4,-.17)
for t in [3,7,11,15,19,23,27,29]:
 note(t-.54,.58,380,.026,0,-.24,.54,noise=2800)
 note(t,.84,119,.082,5,end=35)
 if 7<=t<27:
  for i in range(4):note(t-1.2+i*.3,.29,440*2**(i/6),.028,6,.14)
for i in range(15):note(27+i/7.5,.23,330*2**(i/6),.017,4,.19*(-1)**i)
note(27,2,120,.025,.02,0,1.88,noise=1600)
note(29,.95,110,.083,3)
note(29,.96,1318,.026,3)
mix=.9*np.tanh(1.34*(voice[:,None]+bed))
mix[-2400:]*=np.linspace(1,0,2400)[:,None]
write('episodes/steps.wav',sr,(mix*32767).astype('int16'))
