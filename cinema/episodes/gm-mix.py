# From cinema: python episodes/gm-mix.py ../GM-Liam.mp3
import numpy as np,sys,subprocess
from scipy.io.wavfile import write
from scipy.signal import butter,sosfilt
sr=48000
v=np.zeros(25*sr)
edits=[(.09,2.7,0,1),(3,9.05,2.68,1.116),(9.22,12.68,8.17,.98),(12.85,16.79,11.76,1.02),(17.04,20.44,15.72,.964),(20.55,25.12,19.37,.838)]
end=0
for a,b,d,s in edits:
 u=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',sys.argv[1],'-af',f'atrim=start={a}:end={b},asetpts=PTS-STARTPTS,atempo={s}','-ar','48000','-ac','1','-f','f32le','-']),'<f4')
 i=round(d*sr);assert i>=end;end=i+len(u);print(d,end/sr);v[i:end]=u
v*=.107/np.sqrt(np.mean(v*v))
bed=np.zeros((len(v),2));r=np.random.default_rng(2026)
def tone(at,f,d,g,pan=0,slide=0,noise=False,att=.006):
 i=round(at*sr);t=np.arange(min(len(v)-i,int(d*sr)))/sr
 y=np.sin(6.283185*t*(f+slide*t/d/2))
 if noise:
  y=sosfilt(butter(2,[f,f*4],fs=sr,btype='band',output='sos'),r.normal(size=len(t)));y/=y.std()
 bed[i:i+len(t)]+=(g*y*np.minimum(1,t/att)*np.exp(-3*t/d)*np.minimum(1,(d-t)/.045))[:,None]*[1-pan,1+pan]
for i in range(50):
 t=i*.5;f=[110,130.81,98,123.47,146.83,164.81,196][i//8]
 if i<43:
  for k in [1,1.5,2.01]:tone(t,f*k,.89,.013/k,.14*(-1)**i,att=.045)
  tone(t,f/2,.67,.042)
  if i%2==0 or i>26:tone(t,152,.24,.036,slide=-109)
  tone(t+.26,1530,.06,.008,.28,noise=True)
for t in [1.32,2.68,6.35,8.17,10.02,11.76,13.21,15.72,17.41,19.37,21.94,22.72]:
 tone(t-.2,161,.59,.013,-.27,noise=True,att=.19);tone(t,96,.44,.037,slide=-64)
for t in [5.26,6.42,7.06,7.63,10.95,12.57,14.96,16.81,18.56]:
 for delay,g in [(0,1),(.029,.24),(.078,.08)]:
  tone(t+delay,456,.085,.075*g,slide=-62);tone(t+delay,1212,.056,.031*g,noise=True);tone(t+delay,218,.135,.064*g)
for t in [5.82,11.35,12.91,13.35,13.85,15.39,17.21,19,21.08,21.58]:
 tone(t,2020,.043,.033,noise=True);tone(t+.024,1130,.077,.046,slide=-270)
for t in [6.45,7.09,7.66]:tone(t,207,.23,.043,slide=-86)
tone(8.47,1840,.44,.017,noise=True,att=.14)
tone(20.37,153,1.31,.026,noise=True,att=.32)
for f in [55,110,164.81,220.3,261.63,330]:tone(22.69,f,2.3,.04*(55/f)**.45,att=.028)
tone(24.26,123,.72,.071,slide=-80)
m=.91*np.tanh(1.34*(v[:,None]+bed));m[-720:]*=np.linspace(1,0,720)[:,None]
write('episodes/gm.wav',sr,(32767*m).astype('int16'))
