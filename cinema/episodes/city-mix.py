# From cinema: python episodes/city-mix.py ../City-Liam.mp3
import numpy as np,sys,subprocess
from scipy.io.wavfile import write
from scipy.signal import butter,sosfilt
sr=48000
v=np.zeros(25*sr)
edits=[(.07,3.63,0,1.08),(3.86,10.03,3.36,.99),(10.1,16,9.69,.955),(16.12,21.29,15.98,.914),(21.37,23.92,21.78,.845)]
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
 t=i*.5;f=[146.83,220,196,174.61,146.83,164.81,196][i//8]
 tone(t,f*.5,.92,.043,att=.035)
 tone(t,128,.29,.042,slide=-96)
 for k in [1,1.5,2]:tone(t+.122,f*k,.66,.017/k,.24*(-1)**i,att=.014)
 tone(t+.25,1850,.12,.006,.32,noise=True)
for t in [1.32,2.52,3.36,5.17,7.23,9.69,11.86,13.55,15.98,17.41,18.79,19.65,21.78,23.22]:
 tone(t-.23,242,.68,.016,-.24,noise=True,att=.22)
 tone(t,118,.57,.047,slide=-93)
for t in [5.22,7.41,12.34,13.67,18.91,19.76]:
 for j in range(4):tone(t+j*.07,645*2**(j/6),.21,.021,.22)
for t in [.02,3.51,10.2,16.3,21.9]:
 tone(t,93,2.6,.018,-.35,noise=True,att=.31)
 for k in [392,494]:tone(t+.34,k,.39,.009,.45)
for t in [23.49,23.73,24.32]:
 tone(t,1851,.24,.011,slide=522)
m=.91*np.tanh(1.34*(v[:,None]+bed));m[-720:]*=np.linspace(1,0,720)[:,None]
write('episodes/city.wav',sr,(32767*m).astype('int16'))
