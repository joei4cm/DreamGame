"""Render the five original seamless score cues from the CC0 samples in samples.json."""
import json
import random
import re
import sys
import subprocess
from pathlib import Path
import numpy as np
from scipy import signal
from scipy.io import wavfile

rate = 32000
folder = Path(sys.argv[1])
output = Path(__file__).resolve().parents[1] / 'score'
output.mkdir(exist_ok=True)
parts = {'KSHarp': 'harp','LDFlute':'flute','MOHorn':'horn','Oboe':'reed','susvib':'cello',
         'ViolaEns':'viola','VlnEns':'violin','spic':'short','BKCtbss':'bass','bdrum_ff':'boom',
         'bdrum_muted':'drum','susp':'swell','crash':'crash'}
samples = {}
for file in json.loads(Path(__file__).with_name('samples.json').read_text()):
    kind = next(part for name,part in parts.items() if file.startswith(name))
    freq, audio = wavfile.read(folder / file)
    x = audio.astype(float)
    if x.ndim > 1:
        x = x.mean(1)
    x = signal.sosfilt(signal.butter(2,30,fs=freq,btype='highpass',output='sos'),x)
    x = signal.resample_poly(x,rate,freq)
    x /= max(abs(x))
    x = x[max(0,np.argmax(abs(x)>.035)-2000):]
    x /= np.sqrt(np.mean(x[:rate*2]**2))
    m = re.search('_([A-G])([0-6])_', file)
    pitch = 60
    if m:
        pitch = 'C D EF G A B'.index(m[1]) + int(m[2])*12 + (12 if kind=='harp' else 24)
    samples.setdefault(kind,{})[pitch] = x

def play(part, beat, pitch, beats, strength, pan=0):
    start = int((beat*unit+rng.uniform(-.021,.021))*rate)
    key = min(samples[part],key=lambda k:abs(k-pitch))
    x = samples[part][key]
    step = 2**((pitch-key+rng.uniform(-.028,.028))/12)
    length = min(len(x)/step,rate*(beats*unit+.174))
    v = np.interp(np.arange(length)*step,np.arange(len(x)),x)
    attack = min(len(v)//3,int(rate*(.004 if part in ['harp','short','boom','drum','crash'] else .095)))
    release = min(len(v)//2,int(rate*(.43 if beats>=2 else .182)))
    v[:attack] *= np.linspace(0,1,attack)
    v[-release:] *= np.linspace(1,0,release)
    v *= strength*rng.uniform(.89,1.1)
    index = (start+np.arange(len(v)))%len(bus)
    bus[index] += v[:,None]*np.array([1-pan,1+pan])

# D minor, Dorian and the final turn to D major. Each voicing has its own bass motion.
harmony = {
 'd':(38,50,57,65),'g':(31,50,58,67),'a':(33,52,57,64),'A':(33,52,61,64),
 'b':(34,53,58,62),'f':(29,48,57,65),'c':(36,52,55,62),'e':(40,52,58,67),
 'D':(38,50,57,66),'G':(31,50,59,67),'h':(35,54,59,62),'m':(40,52,59,67)}
# A four-note rising call and its answers, passed between soloists.
melodies = {
 'road': [(62,2),(65,1),(67,1),(69,3),(67,1),(65,1.5),(64,.5),(62,2),(60,3),(0,1),
          (62,1.5),(65,.5),(69,1),(72,1),(70,2),(69,2),(67,2),(64,1),(60,1),(62,3),(0,1)],
 'light':[(69,2),(74,2),(76,1.5),(78,.5),(76,2),(74,1),(71,1),(67,2),(69,3),(0,1),
          (66,1),(69,1),(74,2),(71,3),(69,1),(67,1),(66,1),(64,2),(62,4)],
 'night':[(50,3),(0,1),(53,2),(52,2),(50,3),(0,2),(46,1),(45,2),(50,6),(0,2),(52,2),(53,2),(52,3),(0,1)],
 'battle':[(62,2),(62,1.5),(65,.5),(69,3),(67,1),(65,2),(62,2),(60,3),(0,1),
           (62,3),(69,1),(70,2),(69,1),(65,1),(67,3),(65,1),(64,3),(0,1)],
 'brook':[(65,1),(67,1),(69,1.5),(72,.5),(74,3),(0,1),(76,2),(74,1),(72,1),(69,3),(0,1),
          (67,1),(69,1),(70,2),(69,1.5),(67,.5),(65,2),(64,2),(60,2),(62,3),(0,1)]}
cues = {'road':(71,'dbfcdbgddbfcbgcd'),'night':(56,'dgbadbeAdgbadbeA'),
        'battle':(118,'ddbcdbgaddfcdbgAddbcdbfcdgbedbgA'),
        'brook':(86,'fdcfbgcdfdcfbgca'),'light':(76,'DAhGDAmDDGhDGmAD')}
for name,(bpm,chords) in cues.items():
    rng = random.Random(1678)
    unit = 60/bpm
    bus = np.zeros((round(rate*len(chords)*4*unit),2))
    war = name=='battle'
    night = name=='night'
    for i,c in enumerate(chords):
        beat = 4*i
        bass,root,third,top = harmony[c]
        swell = .75+.38*(i%8)/7
        play('bass',beat,bass,4.08,.34*swell,.12)
        play('cello',beat,root,4,.39*swell,.27)
        play('viola',beat+.04,third,4,.24*swell,-.24)
        if i%8>=3 or name=='light':
            play('violin',beat,top,4.1,.24*swell,-.38)
        if war:
            for j in [0,.5,1.5,2,2.5,3,3.5]:
                play('short',beat+j,root if j in [0,2,3] else third,.48, .91 if j%2==0 else .56,.24)
            for j in ([0,.75,1.5,2,3,3.5] if i%4==3 else [0,1.5,2.5,3]):
                play('drum',beat+j,58+(j%2)*3,.76,.63)
            play('boom',beat,60,3,1.06)
            if i%8==0:play('crash',beat,57,5,.31,-.36)
            if i%8==7:play('swell',beat-1,60,5,.28,.3)
        elif not night:
            for j,n in enumerate([root,third,top,third+12,top,third]):
                if name=='road' and j in [2,4]: continue
                play('harp',beat+[0,.5,1,1.5,2.5,3][j],n,2.45,.31 if j==0 else .18,-.29)
        elif i%4 in [0,3]:
            play('boom',beat,53,4,.61)
            play('harp',beat+2,third+12,3,.15,.3)
    for repeat in range(len(chords)//8):
        part = {'road':['reed','violin'],'battle':['horn','violin'],'night':['horn','cello'],
                'light':['violin','flute'],'brook':['flute','reed']}[name][repeat%2]
        beat = 32*repeat
        for n,dur in melodies[name]:
            if n:
                pitch=n-(12 if war and part=='horn' else 0)
                play(part,beat,pitch,dur,.68 if war else .51,-.08)
                if name=='light' or (war and repeat>=2):
                    play('horn',beat,n-12,dur,.36,.31)
            beat+=dur
    # Circular convolution preserves the natural reverb tail at the loop boundary.
    length = int(rate*3.4)
    mix = bus.copy()
    for ch in range(2):
        ir=np.random.default_rng(1684+ch).normal(size=length)*np.exp(np.linspace(0,-6.3,length))
        ir[:int(rate*.033)]=0
        ir=signal.sosfilt(signal.butter(2,5700,fs=rate,output='sos'),ir)
        ir/=np.linalg.norm(ir)
        wet=signal.fftconvolve(bus.mean(1),ir)
        wet[:length-1]+=wet[len(bus):]
        mix[:,ch]+=.34*wet[:len(bus)]
    mix=.94*np.tanh(.184*mix/np.std(mix))
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(rate),'-ac','2','-i','-','-b:a','128k',str(output/(name+'.mp3'))],input=mix.astype('<f4').tobytes(),check=True)
    print(name,round(len(bus)/rate,2),flush=True)
