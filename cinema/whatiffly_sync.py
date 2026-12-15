"""Private voice inputs are predecoded PCM mono 48 kHz. Never commit speech."""
import numpy as np
from scipy.io import wavfile
from pathlib import Path
import json
cuts=[(0,0,2.87,0),(0,2.9,4.84,3),(1,0,1.42,5.97),(0,4.84,6.50,7.16),(0,6.50,8.02,10.36),(0,8.02,10,14.02),(1,1.42,3.76,18.61)]
def tracks():
 for i,x,y,t in cuts:
  sr,pcm=wavfile.read(f'voice{i}.wav')
  assert sr==48000 and pcm.ndim==1
  yield t,pcm[round(x*sr):round(y*sr)].astype(float)/32768
if __name__=='__main__':
 v=np.zeros(1200000)
 for t,z in tracks():
  k=round(t*48000);v[k:k+len(z)]=z
 a=np.sqrt(np.mean(v.reshape(-1,1600)**2,axis=1))
 a=np.clip((20*np.log10(1e-5+a)+48)/28,0,1)
 a=np.convolve(a,[.17,.66,.17],mode='same')
 src=Path('episodes/whatiffly001.js')
 s=src.read_text().split('// Recorded')[0]
 src.write_text(s+'// Recorded dialogue amplitude by frame, 30 Hz\nconst speech='+json.dumps((a*99).astype(int).tolist())+';\n')
