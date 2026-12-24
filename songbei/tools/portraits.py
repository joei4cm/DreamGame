"""Bake MPFB CC0 character sculpts on the shared Songbei head topology.
Run in the folder with base.obj and unpacked targets (HUMANS.md).
"""
from pathlib import Path
import base64
import numpy as np

xyz, polys, eyes = [], [], set()
for row in Path("base.obj").read_text().splitlines():
    if row.startswith("v "):
        xyz.append(list(map(float, row.split()[1:4])))
    if row.startswith("g "):
        group = row.split()[1]
    if row.startswith("f ") and group in ("body", "helper-l-eye", "helper-r-eye"):
        f = [int(k.split("/")[0])-1 for k in row.split()[1:]]
        if group != "body":
            eyes.update(f)
        polys.append(f)

def shape(name):
    a = np.zeros_like(xyz)
    for row in Path(name).read_text().splitlines():
        if row and row[0].isdigit():
            i, *v = row.split()
            a[int(i)] = list(map(float, v))
    return a

rest = np.array(xyz) + shape("asian-male-young")
top = rest[list(eyes),1]
floor = (top.max()+top.min())*.5 - 1.5
ids = list(dict.fromkeys(i for f in polys if rest[f,1].min() >= floor for i in f))
def pack(delta):
    # Original index and signed tenths of a millimetre.
    a = delta[ids]
    idx = np.where(abs(a).max(axis=1) >= .00085)[0]
    return base64.b64encode(np.column_stack((idx, np.rint(a[idx]*10000))).astype('<i2').tobytes()).decode()

def pair(name):
    return shape("l-"+name)+shape("r-"+name)

square,oval,taper = map(shape, ("head-square","head-oval","head-invertedtriangular"))
width,short,tip = map(shape, ("chin-width-incr","chin-height-decr","chin-prominent-incr"))
high,bridge,wide,depth = map(shape, ("nose-point-up","nose-hump-incr","nose-width2-incr","nose-scale-depth-incr"))
upper,lower,angle,span,bow = map(shape, ("mouth-upperlip-volume-incr","mouth-lowerlip-volume-incr","mouth-angles-up","mouth-scale-horiz-incr","mouth-cupidsbow-incr"))
fold,lid,bag,canthus,cheek = map(pair, ("eye-eyefold-up","eye-height2-incr","eye-bag-incr","eye-corner2-up","cheek-bones-incr"))
# Slight lid variations keep closure on the shared eyeballs.
portraits = [
    .24*square+.22*width+.36*bridge+.23*depth+.18*span-.12*angle+.35*fold+.18*bag+.32*tip,
    .27*oval+.22*taper-.25*width+.28*high+.31*upper+.36*lower+.39*bow+.27*angle+.55*fold+.48*lid+.4*canthus,
    .18*square+.26*short+.43*wide+.41*bridge+.32*span-.17*angle+.84*bag-.3*canthus+.17*cheek,
    .25*oval-.28*width+.44*tip+.36*depth+.35*bridge-.16*span+.37*fold+.32*lid+.27*bag,
    .31*short+.26*wide+.23*high+.3*angle+.38*lower+.28*upper+.26*canthus+.36*lid-.14*cheek,
    .18*taper+.44*tip+.32*depth+.55*bridge-.39*angle+.27*span+.93*bag-.35*canthus+.25*cheek,
    .16*oval+.35*taper-.43*width+.39*depth+.36*high+.37*angle+.42*upper+.66*bow+.61*fold+.51*lid+.46*canthus,
    .18*oval-.23*width+.31*wide+.2*short-.17*angle+.33*lower+.34*span+.82*bag-.24*canthus+.29*cheek,
]
speech = (.8*shape("mouth-parling")+.16*shape("mouth-elevation")+.32*shape("mouth-depression-retraction")
          +.24*shape("mouth-eversion")+.29*shape("nose-left-elevation")+.23*shape("nose-right-elevation")
          +.25*shape("eyebrows-left-extern-up")+.19*shape("eyebrows-right-extern-up"))
out=Path(__file__).resolve().parents[1]/'sculptData.js'
out.write_text("// MPFB CC0. Regenerate with tools/portraits.py.\nexport const sculpts = [\n"+
               "".join("  '"+pack(p)+"',\n" for p in portraits)+"]\nexport const speechShape = '"+pack(speech)+"'\n")
