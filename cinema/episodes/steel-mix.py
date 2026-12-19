# From cinema: python episodes/steel-mix.py ../Steel-Liam.mp3
import numpy as np,sys,subprocess
from scipy.io.wavfile import write
from scipy.signal import butter,sosfilt
sr=48000
v=np.zeros(30*sr)
edits=[(0,28.32,0,.948)]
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
for j in range(60):
 t=j*.5;f=[110,130.81,98,87.31,110,146.83,164.81,110][j//8]
 for k in [.5,1,1.5,2.01]:tone(t,f*k,1.18,.012/k,(-1)**j*.24,att=.08)
 if j%2==0 or j>40:tone(t,128,.32,.053,slide=-105)
 if 12<t<26:tone(t+.25,1850,.12,.007,.32,noise=True)
for t in [1.32,3.1,5.36,6.34,9.8,10.94,12.71,14.74,16.5,18,20.22,22.16,24.26,26.48,27.56,28.7]:
 tone(t-.23,230,.65,.017,-.2,noise=True,att=.2)
 tone(t,129,.65,.066,slide=-112)
 for i in [1,2.01,3.02]:tone(t,220*i,1,.021/i,.16)
for t in [6.36+i*.1 for i in range(16)]+[22.17+i*.081 for i in range(19)]+[24.4+i*.084 for i in range(19)]:
 tone(t,940,.078,.016,slide=277)
for j in range(8):
 t=16.48+j*.39;tone(t,360,.32,.026,noise=True);tone(t,518,.45,.018,slide=-48)
tone(27.4,71,2.32,.031,noise=True,att=.25)
tone(29.35,81,.62,.063,slide=-44)
m=.91*np.tanh(1.34*(v[:,None]+bed));m[-720:]*=np.linspace(1,0,720)[:,None]
write('episodes/steel.wav',sr,(32767*m).astype('int16'))
