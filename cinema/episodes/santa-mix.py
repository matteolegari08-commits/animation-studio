# From cinema: python episodes/santa-mix.py ../Santa-Liam.mp3
import numpy as np,sys,subprocess
from scipy.io.wavfile import write
from scipy.signal import butter,sosfilt
sr=48000
v=np.zeros(30*sr)
edits=[(0,4.76,0,1.065),(5.15,8,4.49,.94),(8.14,12.09,7.85,1),(12.32,16.91,12,1),(16.98,22.83,16.65,1.052),(22.96,27.12,22.28,1.02),(27.2,30.08,26.58,.91)]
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
for j in range(54):
 t=j*.5;f=[293.66,220,246.94,196,293.66,369.99,196,220][j//4%8]
 tone(t,f/4,1.3,.037,att=.055)
 for k in [1,1.5,2]:tone(t,f*k,.65,.012/k,.28*(-1)**j,att=.023)
 if j%4!=3:
  for k in [2,4.01,5.78,8.2]:tone(t,f*k,1.1,.048/k,.3*(-1)**j)
 tone(t+.25,3100,.13,.006,.42,noise=True)
for t in [0,2.4,4.24,7.82,9,10,11,11.76,16.55,18.42,19.65,21.28,22.25,24.22,26.28]:
 tone(t,185,.86,.021,-.2,noise=True,att=.21);tone(t,155,.54,.049,slide=-115)
for t in [5.4,9.43,12.7,15.46,18.93,20.56,24.94]:
 for i in range(4):tone(t+i*.063,880+i*220,.21,.019,.24)
for t in [14.2,26.6,27.1,28,28.27,29.3]:
 tone(t,720,.139,.028,noise=True);tone(t,211,.13,.048,slide=-140)
for i in range(28):tone(26.65+r.random()*3,320,.09,.009,r.uniform(-.6,.6),noise=True)
for j,f in enumerate([587,740,880,1174]):tone(29.35+j*.111,f,.55,.038)
m=.91*np.tanh(1.34*(v[:,None]+bed));m[-720:]*=np.linspace(1,0,720)[:,None]
write('episodes/santa.wav',sr,(32767*m).astype('int16'))
