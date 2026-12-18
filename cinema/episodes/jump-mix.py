# From cinema: python episodes/jump-mix.py ../Jump-Liam.mp3
import numpy as np,sys,subprocess
from scipy.io.wavfile import write
from scipy.signal import butter,sosfilt
sr=48000
v=np.zeros(15*sr)
edits=[(0,13.84,0,.927)]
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
for j in range(30):
 t=j*.5;f=[146.83,174.61,220,196,233.08,261.63][j//5]
 tone(t,f/2,.67,.052,slide=-9)
 tone(t+.25,3100,.1,.006,.3,noise=True)
 for k in [1,1.5,2]:tone(t,f*k,1.14,.013/k,.24*(-1)**j,att=.08)
 if j%2==0:tone(t,144,.18,.065,slide=-105)
for i,(a,b,c) in enumerate([(0,.56,1.2),(2.77,.52,1.28),(5.33,.38,1.06),(7.43,.41,1.14),(9.83,.77,2.56)]):
 tone(a,280,.49,.014,noise=True,att=.08)
 tone(a+b,196,.46,.046,slide=380)
 tone(a+b,96,.18,.073,slide=-60)
 tone(a+b,430,c-b,.012,.2,noise=True)
 for k in [1,2,3]:tone(a+c,k*440*2**(i/4),.84,.041/k,-.16)
 if i<4:tone(a+2*c-b,110,.21,.062,slide=-70)
for i in range(6):tone(13.13+i*.11,440*2**(i/6),.33,.017)
tone(14.55,110,.45,.069,slide=-68)
m=.91*np.tanh(1.34*(v[:,None]+bed));m[-720:]*=np.linspace(1,0,720)[:,None]
write('episodes/jump.wav',sr,(32767*m).astype('int16'))
