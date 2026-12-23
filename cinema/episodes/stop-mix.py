import sys,subprocess,numpy as np
from scipy.io.wavfile import write
from scipy.signal import butter,sosfilt
S=48000
v=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',sys.argv[1],'-af','atempo=0.94642857','-ar',str(S),'-ac','1','-f','f32le','-']),'<f4')
a=np.zeros((28*S,2));a[:min(len(v),len(a))]=v[:len(a),None]*.82
r=np.random.default_rng(42)
def fx(at,d,f,amp,k=3,end=None,pan=0):
 i=round(at*S*28/26.5);n=min(len(a)-i,int(S*d));t=np.arange(n)/S
 if isinstance(f,list):
  y=sosfilt(butter(2,f,btype='bandpass',fs=S,output='sos'),r.normal(size=n));y/=np.std(y)
 else:y=np.sin(6.283185*(f*t+((end or f)-f)*t*t/d/2))
 a[i:i+n]+=((y*amp*np.minimum(t*600,1)*np.exp(-k*t/d)*np.minimum(1,(d-t)*70))[:,None]*[1-pan,1+pan])
for j in range(53):
 t=j/2;f=[82.41,110,73.42,98][j//4%4];dark=11<t<24.6
 if not 8.5<=t<=10.5:
  fx(t,.53,f,.057,4);fx(t,.24,138,.07,6,43)
  if not dark:fx(t+.23,.08,[4200,9900],.014,6);fx(t+.23,.34,f*[4,6,5,8][j%4],.025,5,pan=.4*(-1)**j)
  else:fx(t,1.3,1.5*f,.018,2,1.6*f)
for t in [.58,6.99,13.65,24.48]:
 fx(t,.08,[1300,8900],.11,7);fx(t,.13,1150,.15,9,260);fx(t,.46,640,.035,3,1550);fx(t,.53,[320,1480],.019)
for t in [3.69,5,6.16,8.41,10.87,15.49,17.41,20.98,22.07,24.52]:fx(t,.36,[300,2000],.022);fx(t,.21,310,.051,5,71)
for j in range(7):fx(3.75+.115*j,.32,880+j%3*220,.039,6)
for t in [7.28,7.63,8.04,23.5,23.86]:fx(t,.18,112,.094,6,54)
for j,f in enumerate([368,329,246]):fx(9.64+j*.29,.39,f,.043,2,f*.75)
for j in range(9):fx(15.44+j*.16,.16,980+100*j,.017,4)
for t in [19.54,22.43,26.01]:fx(t,.28,425,.079,4,70)
for j in range(8):fx(24.49+j*.044,.16,[650+j*80,2300],.013,3)
a[-1300:]*=np.linspace(1,0,1300)[:,None]
print(len(v)/S,np.max(abs(a)))
write('episodes/stop.wav',S,(np.tanh(a*1.5)*32000).astype('int16'))
