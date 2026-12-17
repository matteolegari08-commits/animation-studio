"""Run in cinema with python episodes/price-mix.py path/to/liam.mp3"""
import sys, subprocess, numpy as np
from scipy.io.wavfile import write
from scipy.signal import butter,sosfilt
sr=48000
def clip(a,b,speed):
 return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',sys.argv[1],'-af',f'atrim=start={a}:end={b},asetpts=PTS-STARTPTS,atempo={speed}','-ar','48000','-ac','1','-f','f32le','-']),'<f4')
voice=np.zeros(sr*25)
for a,b,d,s in [(0,2.93,0,1.01),(3.18,5.55,3,.94),(5.7,8.48,6,.98),(8.72,10.99,9,.93),(11.16,13.8,12,.89),(14.09,15.59,16,.91),(15.8,16.98,18,.91),(17.25,19.58,20,.96),(19.83,21.44,23,1)]:
 v=clip(a,b,s);voice[sr*d:sr*d+len(v)]=v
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
for j in range(2):note(0,23,110,.005,.1,(-1)**j*.8,.5,noise=2100)
for i,f in enumerate([73.42,65.41,58.27,55,48.99,46.25,55,36.71]):
 at=i*3
 for k in [1,2,3.01,4.01]:note(at,3.35,f*k,.037/k,.9,.22*(-1)**int(k),.36)
 for j in range(4 if i<6 else 8):
  t=at+j*(.75 if i<6 else .375)
  if t>21.5:break
  note(t,.32,92,.065,6,end=32)
  note(t+.01,.06,1100,.009,5,.25,noise=5500)
  if j%2==0:
   p=[293.66,440,349.23,329.63,293.66,311.13,220,220][(i+j)%8]
   for k in [1,2.002,3.97]:note(t,1.6,p*k,.019/k,5,(j-1)*.21)
for at in [0,1.52,4.7,7.15,9.1,12.76,13.42,14.08,14.74,15.4,16.55,17.1,17.6,18,18.34,18.65,18.92,19.17,19.39,19.6,19.8,20,20.2,20.4,20.6,20.8,21,21.2,21.4]:
 for k in [1,1.505]:note(at,.34,(770+max(0,at-16)*55)*k,.035/k,6,.18,.002)
for t in [3,6,9,12,16,20,21.85,24.5]:
 note(t-.35,.4,250,.025,0,-.25,.36,noise=1800)
 note(t,.53,150,.13,6,end=24)
note(21.85,.13,700,.12,4,0,.001,noise=6500)
note(21.85,1.25,118,.076,3,end=89)
note(22.9,1.63,38,.103,.08,0,1.5,91)
note(23,1.52,110,.048,.03,0,1.45,noise=560)
bed[round(sr*24.5):]=0
note(24.5,.32,175,.32,5,0,.001,30)
note(24.5,.16,220,.19,7,0,.001,noise=7500)
mix=.9*np.tanh(1.37*(voice[:,None]+bed))
write('episodes/price.wav',sr,(mix*32767).astype('int16'))
