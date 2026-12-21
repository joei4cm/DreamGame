"""Remap MPFB shape keys to the vertex order in head.bin. Inputs in README."""
import sys,gzip
import numpy as np
from head import read_model
pos,faces=read_model()
keys=list(dict.fromkeys(i for f in faces if pos[f,1].min()>=6.39 for i in f))
with open(sys.argv[1],'wb') as stream:
    for names in ['chin-width-incr','nose-width2-incr nose-point-width-incr',
                  'l-eye-scale-incr r-eye-scale-incr','eyebrows-angle-down','mouth-angles-up',
                  'l-eye-height1-decr r-eye-height1-decr',
                  'eyebrows-trans-up','l-cheek-bones-incr r-cheek-bones-incr',
                  'asym-mouth-1-l','mouth-angles-down','mouth-lowerlip-height-incr']:
        delta=np.zeros_like(pos)
        for name in names.split():
            for row in gzip.open('forge/'+name+'.gz','rt'):
                if row.strip() and row[0].isdigit():
                    i,*v=row.split()
                    delta[int(i)]+=np.array(v,float)
        print(names,abs(delta[keys]).max())
        (delta[keys]*1000).round().clip(-127,127).astype('i1').tofile(stream)
