"""Rebuild the 25 s PCM stereo mix from the single original Nenneri take.
Run inside cinema. No network requests or speech synthesis.
"""
from pathlib import Path
import argparse
import hashlib
import subprocess as sp
import numpy as np
from scipy import signal, ndimage
from scipy.io import wavfile

SR = 48000
N = SR * 25
tau = np.pi * 2
rng = np.random.default_rng(1525)
score, fx = (np.zeros((N, 2)) for _ in range(2))
clock = np.arange(N) / SR


def timeline(d):
    return clock[:round(SR * d)]


def gate(t, a, r):
    return np.minimum(1, t / a) * np.minimum(1, (t[-1] - t) / r)


def add(track, at, x, pan=0):
    i = round(at * SR)
    n = min(len(x), N - i)
    if n > 0:
        track[i:i+n] += x[:n, None] * np.sqrt([1 - pan, 1 + pan])


def freq(midi):
    return 440 * 2 ** ((midi - 69) / 12)


def noise(t, lo, hi):
    data = rng.standard_normal(len(t))
    x = signal.sosfilt(signal.butter(3, [lo, hi], btype='bandpass', fs=SR, output='sos'), data)
    return x / x.std()


def sweep(at, d, start, end, vol, pan=0, decay=0, harmonics=.12):
    t = timeline(d)
    p = tau * (start * t + (end - start) * t**2 / (2*d))
    x = np.sin(p) + harmonics*np.sin(2*p) + .05*np.sin(3*p)
    add(fx, at, vol*x*np.exp(-decay*t)*gate(t, min(d*.15,.018), d*.27), pan)


def pluck(at, note, vol, pan=0, d=.68):
    t = timeline(d)
    p = tau * freq(note) * t
    x = np.sin(p + 1.15*np.exp(-18*t)*np.sin(2.001*p))
    x += .23*np.sin(3.008*p)*np.exp(-8*t) + .15*np.sin(1.002*p)
    add(score, at, vol*x*np.exp(-5*t)*gate(t, .003, .09), pan)


def chord(at, length, notes, vol):
    t = timeline(length)
    for i, note in enumerate(notes):
        f = freq(note)
        drift = .028*np.sin(tau*(3.3+i*.14)*t) + rng.random()
        for side in (-1, 1):
            p = tau*(f*(1+.0018*side)*t+drift)
            tone = np.sin(p) + .25*np.sin(2*p) + .11*np.sin(3*p)
            add(score, at, tone*vol*gate(t,.41,.69), side*.62)


def music():
    # Felt mallets over a slowly shifting D minor ninth.
    for a, notes in [(0,[38,57,65,76]),(4,[34,53,62,69]),(8,[43,58,65,69]),(12,[33,52,61,70])]:
        chord(a,4.52,notes,.0063)
    for bar, root in enumerate([38,38,34,34,43,43,33,33]):
        for n, offset in enumerate([0,.375,1,1.25,1.75]):
            if bar in [2,3] and n>0:
                continue
            if bar == 7 and n>2:
                break
            note = root + [12,19,24,27,19][n]
            pluck(bar*2+offset,note,.036 if not n else .019,(-1)**n*.32)
    for i, note in enumerate([74,81,77,76,69,72,76,74]):
        pluck([.07,.42,.81,1.56,8.61,8.93,9.23,9.77][i],note,.024,.35*(-1)**i)
    # Rising cluster, a beat of silence, then the reveal and comic chase.
    t = timeline(2.6)
    for j in range(5):
        phase = tau*((150+j*23)*t + (10+2*j)*t**2)
        add(score,14.01,.006*np.sin(phase)*(t/2.6)**2*gate(t,.3,.28),j*.3-.6)
    chord(17.54,2.4,[26,38,45,51,58],.0125)
    for i,n in enumerate([50,51,57,62,63,69,74,75,81,86,87,93]):
        pluck(18.86+i*.151,n,.033, .52*np.sin(i*1.1))
        if i%2==0:
            pluck(18.86+i*.151,n-24,.037)
    chord(21.3,3.7,[38,54,57,64],.0056)
    for i,n in enumerate([50,57,62,66,69,74,69,66,74]):
        pluck(21.36+i*.375,n,.031,.24*(-1)**i)


def effects():
    for s in (-1,1):
        add(fx,0,noise(clock,72,385)*.004*gate(clock,.12,.43),s*.89)
    # Motor rpm falls to zero under the cut to the rotor.
    t = timeline(11.25)
    phase = tau*np.cumsum((91+5*np.sin(t*2))*np.clip((11.14-t)/.66,0,1))/SR
    hum = np.sin(phase)+.36*np.sin(phase*3)+.21*np.sin(phase*6)
    add(fx,0,.019*hum*(.82+.17*np.cos(phase*.25))*gate(t,.04,.47),-.25)
    sweep(10.49,.44,460,79,.036,-.1,4)
    for i in range(3):
        sweep(10.98+i*.082,.075,360-i*55,127,.035,-.2,24)
    # Three dots, three dashes, three dots. Each flash has a matching attack.
    for at in [.24,.52,.8,4.41,4.68,4.95,5.62,6.12,6.62,7.37,7.64,7.91,23.98,24.25,24.52]:
        d = .356 if 5.5<at<7 else .13
        sweep(at,d,925,923,.061,.2,1.55)
        sweep(at+.098,.35,925,922,.012,-.55,9)
        sweep(at+.212,.38,927,922,.007,.65,9)
    for at in [2.28,8.61,14.85,18.9,23.7]:
        sweep(at,.11,454,816,.039,-.2,4)
        sweep(at+.114,.17,721,550 if at!=18.9 else 1270,.027,.1,6)
    for i in range(108):
        at = rng.uniform(0,24.85) if i<68 else rng.uniform(19.76,21.28)
        f = rng.uniform(297,1380)
        sweep(at,.094,f,f*1.76,.013 if i<68 else .023,rng.uniform(-.85,.85),32)
    for at,d,v,pan in [(0,.75,.023,0),(1.72,.44,.014,-.4),(11.68,1.07,.011,.1),
                       (14.63,.93,.018,.5),(17.36,1.53,.050,0),(19.51,1.2,.051,.6)]:
        t = timeline(d)
        add(fx,at,noise(t,100,1030)*v*np.sin(np.pi*t/d)**2,pan)
    for at in [15.96,16.22,16.84,17.1,17.56,18.91,21]:
        sweep(at,.37,116,43,.115 if at in [17.56,21] else .067,0,7)
    sweep(17.56,1.49,88,36,.12,0,1.8,.56)
    sweep(19.59,.77,94,474,.067,.25,.3,.5)
    sweep(20.36,.41,474,57,.063,.76,4)
    for j in range(2):
        t = timeline(.14)
        add(fx,20.976+j*.03,noise(t,230,3400)*.14*np.exp(-29*t)*gate(t,.002,.023),.4-j*.8)
    sweep(20.98,.33,270,47,.18,0,13,.4)
    sweep(23.69,.21,1319,1320,.028,.4,7)
    sweep(23.75,.28,1976,1976,.019,.4,7)


def narration(file):
    digest=hashlib.sha256(file.read_bytes()).hexdigest()
    if digest!='b049adc0b955fa72ad1b199adc0e192790a3fceb7013b9dc64cd9b6dc9c8a13e':
        raise ValueError('Use the original 21.84 s Nenneri take. Different speech needs new timing.')
    data=sp.check_output(['ffmpeg','-v','error','-i',str(file),'-ac','1','-ar',str(SR),'-f','f32le','-'])
    raw=np.frombuffer(data,'<f4').astype(float)
    raw=signal.sosfilt(signal.butter(2,73,fs=SR,btype='high',output='sos'),raw)
    voice=np.zeros(N)
    for start,end,offset in [(0,6.46,.1),(6.46,16.19,.6),(16.19,17.45,1.15),(17.45,21.84,2.95)]:
        x=raw[round(start*SR):round(end*SR)]
        i=round((start+offset)*SR)
        voice[i:i+len(x)]=x*gate(timeline(len(x)/SR),.004,.006)
    rms=np.sqrt(np.maximum(0,ndimage.uniform_filter1d(voice**2,2400)))
    voice*=ndimage.uniform_filter1d(np.minimum(5.2,3.12*(.075/(.001+rms))**.61),900)
    return voice


def mix(file):
    voice=narration(file)
    music()
    effects()
    bed=1.48*score+1.12*fx
    for delay,amp in [(.127,.16),(.239,.13),(.391,.078),(.54,.043)]:
        k=round(SR*delay)
        bed[k:]+=amp*bed[:-k,::-1]
    env=ndimage.uniform_filter1d(ndimage.maximum_filter1d(abs(voice),10080),4800)
    bed*=np.clip(1-env*.84,.64,1)[:,None]
    mix=bed+voice[:,None]
    mix*=gate(clock,.012,.16)[:,None]
    result=.762*np.tanh(1.22*mix/.83)
    wavfile.write(Path(__file__).parent/'episodes/sos.wav',SR,(result*32767).astype('<i2'))


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('take',type=Path)
    mix(parser.parse_args().take)
