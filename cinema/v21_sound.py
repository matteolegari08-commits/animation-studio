"""Five-second procedural cues, rendered locally with the existing audio stack."""
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

rate = 48000
target = Path(__file__).parent / "episodes"


def score(name):
    rng = np.random.default_rng(21)
    mix = np.zeros((rate * 5, 2))

    def cue(at, length, start, end, gain, noise=0, pan=0, attack=.04):
        i = round(at * rate)
        t = np.arange(min(round(length * rate), len(mix) - i)) / rate
        u = t / length
        env = np.minimum(1, u / attack) * (1-u)**1.6
        phase = 2*np.pi*t*(start+(end-start)*u*.5)
        signal = np.sin(phase)+.23*np.sin(phase*2)
        if noise:
            hiss = sosfilt(butter(2, noise, fs=rate, output="sos"), rng.normal(size=len(t)))
            signal = .32*signal + hiss/(np.std(hiss)+1e-8)*.46
        stereo = np.array([1-pan, 1+pan]).T
        mix[i:i+len(t)] += (gain*signal*env)[:, None]*stereo

    if name == 'cartoon':
        for i, note in enumerate([262,330,392,523]):
            cue(i*.32,.29,note,note*.99,.28)
        cue(1.22,.5,1220,189,.33)
        cue(1.59,1.05,360,1220,.18)
        cue(2.6,.89,1220,238,.18)
        cue(3.47,.38,156,62,.42,1600)
        for i,n in enumerate([784,988,1175,1568]):
            cue(3.68+.151*i,.61,n,n,.18)
    elif name == 'cinema2':
        for at in [.02,.54,1.08,1.62,2.18]:
            cue(at,.21,131,43,.27,710)
        cue(.29,3.37,48,207,.67,435,-.13,.696)
        for hz in [371,457]:
            cue(1.11,.76,hz,hz-17,.19)
        cue(2.14,1.47,233,42,.79,2480,-.32,.391)
        for at in [2.968,3.085,3.166]:
            cue(at,.31,133,44,.39,861,.23)
        cue(3.21,.56,89,46,.31,2600)
        for at in [3.71,3.89,4.46,4.64]:
            cue(at,.24,88,41,.39)
    elif name == 'stick2':
        for i in range(10):
            cue(.5*i,.24,125,44,.16)
        for at in [.63,1.03,1.381,2.04,2.935,3.39]:
            cue(at,.21,145,54,.24,913)
        for at in [.78,1.42,2.21,2.692,3.61]:
            cue(at,.459,274,65,.32,1933,0,.49)
        for at in [76/30,3.879,4.085]:
            cue(at,.417,149,32,.65,478,-.17)
            cue(at,.103,520,126,.314,3810)
    elif name == 'cinema':
        for at in [.09,.62,1.18,3.18,3.35]:
            cue(at,.27,112,47,.42,670)
        cue(.26,3.4,48,192,.65,425,-.15,.66)
        cue(1.19,.85,372,349,.21)
        cue(1.19,.85,463,456,.16)
        cue(2.19,1.4,210,49,.86,2500,-.31,.397)
        for at in [3.71,3.89,4.46,4.64]:
            cue(at,.24,88,41,.39)
    elif name == 'retro':
        for base in [51,54,104]:
            cue(0,5,base,base*.96,.17,0,0,.24)
        for at in [.13,.7,1.24,1.76]:
            cue(at,.47,110,48,.23,900)
        for at in [1.46,1.78,2.93,3.78]:
            cue(at,.17,504,147,.15,4700)
        cue(1.74,1.41,122,121,.15)
        cue(3.69,1.31,72,41,.36,167,0,.34)
    else:
        for i in range(10):
            cue(.5*i,.24,125,44,.22)
        for at in [.44,.86,1.66,2.16,2.74,3.49]:
            cue(at,.52,231,67,.29,1704,0,.39)
        for at in [2.54,4.09,4.28]:
            cue(at,.46,131,31,.64,523,-.17)
            cue(at,.117,470,131,.29,3697)
    wavfile.write(target / f'v21-{name}.wav',rate,(np.tanh(mix)*30000).astype('int16'))


if __name__ == '__main__':
    for style in ('cartoon','cinema','retro','stick','stick2','cinema2'):
        score(style)
