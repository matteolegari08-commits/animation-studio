import numpy as np,subprocess,sys
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
S=48000
r=np.random.default_rng(42)
v=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',sys.argv[1],'-af','atempo=0.952381','-ar',str(S),'-ac','1','-f','f32le','-']),'<f4')
a=np.zeros((36*S,2));a[:min(len(v),len(a))]=v[:len(a),None]*.82
def fx(at,d,f,amp,k=3,end=None,pan=0):
 i=round(at*S*1.05);n=min(len(a)-i,int(S*d));t=np.arange(n)/S
 if isinstance(f,list):
  y=sosfilt(butter(2,f,btype='bandpass',fs=S,output='sos'),r.normal(size=n));y/=np.std(y)
 else:y=np.sin(6.283185*(f*t+((end or f)-f)*t*t/d/2))
 a[i:i+n]+=((y*amp*np.minimum(t*400,1)*np.exp(-k*t/d)*np.minimum(1,(d-t)*70))[:,None]*[1-pan,1+pan])
for j in range(72):
 t=j/2.1;f=[73.42,58.27,87.31,65.41][j//8%4];g=.6+t/53
 if j%4==0:
  for h in [1,2,3,4,6]:fx(t,2.4,f*h,.024*g/h**.65,2,pan=.3*(-1)**h)
 if t<21.7 or t>25.4:
  fx(t,.35,96,.046*g,6,36);fx(t,.64,f*[4,6,8,6,5,8,6,4][j%8],.018*g,5,pan=.35*(-1)**j)
  if j%4==2:fx(t,.21,[250,3200],.014,6)
for t in [0.42,1.14,1.86,2.65,3.35,15.26,16.57,17.04]:
 fx(t,.29,155,.16,7,43);fx(t,.145,[300,3100],.055,7)
for t in list(np.arange(.08,2.6,.36))+list(np.arange(12.25,16.6,.34))+[27.55,28.15,28.75,29.35]:
 fx(t,.14,[80,860],.033,5);fx(t,.1,[1800,6800],.009,4)
for t in [3.7,8,11.9,19.9,23.2,25.75,29.6]:
 fx(t,.52,[240,1400],.018,3);fx(t,.58,106,.064,4,41)
for p in [-.7,.7]:
 fx(0,13,[110,560],.005,1,pan=p);fx(13.45,1.7,[1800,11000],.009,.4,pan=p)
 for j in range(13):fx(27+j*.51,1.9,[240,1500],.0018+j*.00067,1,pan=p)
for t in [11.8,17.13]:fx(t,.29,2640,.015,2,2480)
a[-2400:]*=np.linspace(1,0,2400)[:,None]
print(len(v)/S,np.max(abs(a)))
write('episodes/football.wav',S,(np.tanh(a*1.35)*32000).astype('int16'))
