"""Run in cinema with python episodes/prison-mix.py path/to/liam.mp3"""
import sys, subprocess, numpy as np
from scipy.io.wavfile import write
from scipy.signal import butter,sosfilt
sr=48000
def clip(a,b,speed):
 return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',sys.argv[1],'-af',f'atrim=start={a}:end={b},asetpts=PTS-STARTPTS,atempo={speed}','-ar','48000','-ac','1','-f','f32le','-']),'<f4')
voice=np.zeros(sr*35)
edits=[(0, 4.76, 0, 1.195), (4.99, 10.17, 4, 1.12), (10.49, 13.89, 8.65, 1.02), (14.2, 18.22, 12, 1.01), (18.49, 21.82, 16, 0.88), (21.98, 27.81, 20, 1.02), (28.08, 30.65, 25.79, 0.86), (30.78, 36.27, 29, 0.92)]
end=0
for a,b,d,s in edits:
 v=clip(a,b,s)
 start=round(d*sr)
 assert start>=end
 end=start+len(v)
 print(d,end/sr)
 voice[start:end]=v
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
# Minor ninth, low bowed pedal and a three-note glass motif.
for at,d,f in [(0,4,73.416),(4,4.43,65.41),(8.43,3.57,55),(12,4,73.416),(16,4,69.3),(20,5,49),(25,4,55),(29,6,73.416)]:
 for j,k in enumerate([1,1.498,2,2.38,4.238]):
  for p in [-1,1]:note(at,d+.1,k*f*(1+p*.0014),.017/k,.53,p*.43,.36)
 for i in range(int(2*d)):
  t=at+i*.5
  if 8.44<t<12 or 16<t<20 or 26<t<29:continue
  if i%2==0 or t>29:note(t,.42,92,.058,5,end=38)
  if i%4==0:
   for q in [1,2.006,3.98]:note(t,1.84,4*f*[1,1.19,1.498][(i//4)%3]*q,.02/q,4,.19,.018)
for t in [0,2.4,4,5.87,8.43,12,14.03,17.31,20,22.36,25.36,29,31.48,33.13]:
 if t>0:note(t-.35,.4,180,.021,.1,-.28,.35,noise=1900)
 note(t,.74,148,.089,6,end=31)
for t in [.14,.58,1.02]:note(t,.86,530*(1+.46*t),.021,5,.3)
# Wind, fluorescent hum, then footsteps moving left to right.
for p in [-1,1]:
 note(4,8,90,.008,.45,.69*p,.24,noise=520)
 note(8.43,3.53,395,.006,.56,.67*p,.74,noise=1350)
note(5.87,2.56,100,.012,.2)
for i,t in enumerate([9.11,9.78,10.43,11.02,11.62]):
 p=-.64+i*.31
 note(t,.28,77,.105,5,p,.002,42)
 note(t,.24,84,.086,6,p,.003,noise=360)
 note(t+.056,.17,640,.026,5,p,.004,noise=2400)
# Pool and pendulum, midnight chime, timber strain and two latch rattles.
note(12,2.08,570,.009,.52,.33,noise=1300)
for i in range(6):
 t=14.28+i*.5
 note(t,.104,1430+160*(i%2),.048,6,.2,.001)
 note(t,.065,800,.025,5,.3,.001,noise=4200)
for k in [1,2.03,2.86,4.11]:note(16.78,2.64,246.94*k,.045/k,3.4,-.14,.005)
for k in [1,2,3]:note(17.42,1.12,157*k,.022/k,1,.28,.18,102*k)
for t in [18.78,19.01,19.25,19.43,19.71]:
 note(t,.136,280,.087,6,.16,.001,120);note(t,.1,480,.045,5,.21,.001,noise=3200)
 note(t+.019,.168,2068,.024,6,.22,.001)
# Life support, servo, radio squelch and a failed connection.
for s in [-1,1]:note(20,9,180,.009,.3,.62*s,.32,noise=940)
for t in [22.36,23.86,25.36]:
 note(t,.45,90,.035,3,-.17,.03,268);note(t,.24,560,.018,2,.17,.06,noise=1670)
for t in [25.47,25.88,26.29,26.45,27.23]:
 note(t,.114,1360 if t<26.28 else 548,.033,2,0,.002)
for t,d in [(25.62,.21),(25.98,.31),(26.53,.32),(27.39,.31)]:
 note(t,d,880,.023,1,.21,.006,noise=5200)
note(27.84,1.18,65,.066,2.3,end=36)
note(34.56,.44,109,.132,4,end=29)
mix=.9*np.tanh(1.34*(voice[:,None]+bed))
mix[-1920:]*=np.linspace(1,0,1920)[:,None]
write('episodes/prison.wav',sr,(mix*32767).astype('int16'))
