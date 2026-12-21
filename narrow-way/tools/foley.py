"""Run from directory containing Kenney OGG packs and six CC0 loops. Argument: game folder."""
import json,subprocess as sp,sys
from pathlib import Path
import numpy as np
out=Path(sys.argv[1])
rate=32000
def read(name,n=1):
    path=next(Path('.').rglob(name+'.ogg'))
    return np.frombuffer(sp.check_output(['ffmpeg','-loglevel','error','-i',str(path),'-ar',str(rate),'-ac',str(n),'-f','f32le','-']),np.float32).reshape((-1,n))
def write(name,a):
    sp.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(rate),'-ac',str(a.shape[1]),'-i','-','-b:a','96k' if a.shape[1]==2 else '80k',str(out/'score'/(name+'.mp3'))],input=a.astype('f').tobytes(),check=True)
bank=[]; index={}; head=0
for n in 'footstep_grass footstep_concrete footstep_wood impact_metal_heavy impact_plate_medium impact_punch_heavy impact_wood_heavy impact_soft_heavy impact_glass_light impact_mining'.split():
    bank.extend(n+'_%03d'%i for i in range(3))
bank+='book_flip_1 book_close knife_slice knife_slice_2 cloth_1 cloth_2 cloth_3 metal_latch belt_handle_1 handle_coins draw_knife_1 creak_1 door_open_1'.split()
clips=[]
for name in bank:
    a=read(name); peak=np.max(abs(a))
    starts=np.where(abs(a[:,0])>.012*peak)[0]
    a=a[max(0,starts[0]-128):starts[-1]+1600]/peak*.79
    index[name]=[round(head/rate,5),round(len(a)/rate,5)]
    a=np.pad(a,((0,3900),(0,0)))
    clips.append(a);head+=len(a)
write('foley',np.concatenate(clips))
(out/'foley.json').write_text(json.dumps(index,indent=1)+'\n')
for name,seconds in zip(['wind','birds','crickets','rain','stream','storm'],[23,31,22,26,19,34]):
    a=read(name,2)
    begin=0
    if name=='storm':
        # keep the thunder roll in the selected loop
        peak=np.argmax([np.mean(b*b) for b in np.array_split(a,len(a)//rate)])
        begin=max(0,min(len(a)-(seconds+2)*rate,(peak-10)*rate))
    n=seconds*rate
    x=a[begin:begin+n].copy()
    alpha=np.linspace(0,np.pi/2,rate)[:,None]
    x[:rate]=x[:rate]*np.sin(alpha)+a[begin+n:begin+n+rate]*np.cos(alpha)
    x*=min(.89/np.max(abs(x)),.104/np.sqrt(np.mean(x*x)))
    write(name,x)
