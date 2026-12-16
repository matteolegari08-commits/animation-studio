"""Mix two locally supplied takes. No network or voice generation."""
import subprocess,sys
from pathlib import Path
import numpy as np
from scipy.io.wavfile import write
rate=48000
mix=np.zeros((rate*15,2))
for file,edits,pan in zip(sys.argv[1:3],[
 [(0,2.14,.42),(2.21,4.32,3.14),(4.38,6.14,5.84),(6.21,7.36,8.35)],
 [(0,.8,11.03),(.83,2.32,12.24)]],[-.07,.07]):
 data=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',file,'-ac','1','-ar',str(rate),'-f','f32le','-']),'<f4')
 for a,b,start in edits:
  y=data[round(a*rate):round(b*rate)].copy()
  y[:150]*=np.linspace(0,1,150)
  y[-150:]*=np.linspace(1,0,150)
  j=round(start*rate)
  mix[j:j+len(y)]=y[:,None]*[1-pan,1+pan]
if len(sys.argv)!=3: raise SystemExit('Supply Liam and Libby MP3 paths')
mix*=.87/np.max(abs(mix))
# Quiet room tone under pauses.
mix+=np.random.default_rng(22).normal(0,.00027,mix.shape)
for name in ['goldfish','goldfish-wide']:
 write(Path(__file__).parent/'episodes'/f'{name}.wav',rate,(mix*32767).astype('int16'))
