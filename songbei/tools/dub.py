import json, numpy as np, onnxruntime as rt
from pathlib import Path

model = Path("kokoro-multi-lang-v1_1")
opt = rt.SessionOptions()
opt.intra_op_num_threads = 1
session = rt.InferenceSession(
    str(model / "model.onnx"), opt, providers=["CPUExecutionProvider"]
)
voices = np.fromfile(model / "voices.bin", dtype="float32").reshape(-1, 510, 1, 256)
tokens = {
    s.rsplit(" ", 1)[0]: int(s.rsplit(" ", 1)[1])
    for s in (model / "tokens.txt").read_text().splitlines()
}
lex = {
    s.split()[0]: "".join(s.split()[1:])
    for s in (model / "lexicon-zh.txt").read_text().splitlines()
    if s.split()
}
lex.update(dict(zip("，。？！、：；“”　", ',.?!,:;"" ')))


def read(line, voice, speed):
    phonemes = phones(line)
    ids = [tokens[c] for c in phonemes]
    wave, dur = session.run(
        None,
        dict(
            tokens=np.array([[0, *ids, 0]], np.int64),
            style=voices[voice, len(ids)],
            speed=np.array([speed], np.float32),
        ),
    )
    return wave.ravel(), dur.ravel(), phonemes


# Correct polyphones and tone sandhi before synthesis.
def phones(line):
    line = line.replace("《", "").replace("》", "")
    # Colloquial readings in these particular Songbei lines. Keep the
    # written subtitles intact, including suffixes pronounced as a light r.
    arr = [lex[c] for c in line]
    if shop or story:
        readings={"搁":"ㄍㄜ1","咱":"ㄗㄢ2","咋":"ㄗㄚ3","呗":"ㄅㄟ5","哎":"ㄞ1","这":"ㄓㄟ4","啥":"ㄕㄚ2","瞅":"ㄔ又3","啦":"ㄌㄚ5"}
        for i,c in enumerate(line):
            if c in readings: arr[i]=readings[c]
            if line[i:i+2]=="落车": arr[i]="ㄌㄚ4"
            if line[i:i+2]=="得嘞": arr[i]="ㄉㄜ2"
            if line[i:i+2]=="暖和": arr[i+1]="ㄏ我5"
            if line[i:i+2]=="里走": arr[i]="ㄌㄧ3"
            if line[i:i+2]=="着呢": arr[i]="ㄓㄜ5"
            if line[i:i+2]=="瞅着" or line[i:i+2]=="不着": arr[i+1]="ㄓㄠ2"
            if line[i:i+2]=="找着": arr[i+1]="ㄓㄠ2"
            if line[i:i+2]=="消停": arr[i+1]="ㄊ应5"
            if line[i:i+2]=="稀罕": arr[i+1]="ㄏㄢ5"
            if line[i:i+2]=="动静": arr[i+1]="ㄐ应5"
            if line[i:i+2]=="筋道": arr[i+1]="ㄉㄠ5"
            if line[i:i+2]=="哥们": arr[i+1]="ㄇㄣ5"
            if line[i:i+2]=="着没": arr[i]="ㄓㄠ2"
            if line[i:i+2]=="冻够": arr[i]="ㄉ中4"
    for word, sounds in {
        "这": "ㄓㄟ4", "那": "ㄋㄟ4", "寻思": "ㄒ阴2 ㄙㄭ5", "一宿": "ㄧ1 ㄒ又3",
        "歇": "ㄒㄝ1", "旮旯": "ㄍㄚ1 ㄌㄚ2", "奔站": "ㄅㄣ4 ㄓㄢ4",
        "得多": "ㄉㄟ3 ㄉ我1", "得让": "ㄉㄟ3 ㄖㄤ4", "得他": "ㄉㄟ3 ㄊㄚ1",
        "脑袋": "ㄋㄠ3 ㄉㄞ5", "热乎": "ㄖㄜ4 ㄏㄨ5", "照得": "ㄓㄠ4 ㄉㄜ5",
        "供出": "ㄍ中4 ㄔㄨ1", "嗑儿": "ㄎㄜ4 ㄦ5", "跟着": "ㄍㄣ1 ㄓㄜ5",
        "昨个": "ㄗ我2 ㄍㄜ5", "摁": "ㄣ4", "背面": "ㄅㄟ4 ㄇ言4",
        "会儿": "ㄏ为4 ㄦ5", "扭头": "ㄋ又3 ㄊㄡ2", "啥": "ㄕㄚ2",
        "这儿": "ㄓㄜ4 ㄦ5", "响了": "ㄒ阳3 ㄌㄜ5", "了两": "ㄌㄜ5 ㄌ阳3"
    }.items():
        start = 0
        while (at := line.find(word, start)) != -1:
            arr[at:at+len(word)] = sounds.split()
            start = at + len(word)
    for i, c in enumerate(line):
        pair = line[i : i + 2]
        if story:
            if pair in ("师傅","带子","柜子","孩子","盒子","单子","片子","后头","清楚","咳嗽","名字","哎呀"):
                arr[i+1]=arr[i+1][:-1]+"5"
            if pair=="待？": arr[i]="ㄉㄞ1"
            if pair=="三一": arr[i+1]="ㄧㄠ1"
            if pair=="相片": arr[i]="ㄒ阳4"
            if pair=="唠到": arr[i]="ㄌㄠ4"
            if pair=="蹲着": arr[i+1]="ㄓㄜ5"
        if pair == "着。": arr[i] = "ㄓㄠ2"
        if pair == "藏住": arr[i] = "ㄘㄤ2"
        if pair == "行李": arr[i] = "ㄒ应2"
        if pair in ("还留","还蹲","还响"): arr[i] = "ㄏㄞ2"
        if pair == "卡了": arr[i] = "ㄎㄚ3"
        if pair == "打表": arr[i] = "ㄉㄚ3"
        if c == "一" and pair!="一七" and i + 1 < len(arr) and line[i - 1] != "第":
            if arr[i + 1][-1] == "4":
                arr[i] = "ㄧ2"
            elif arr[i + 1][-1] in "123":
                arr[i] = "ㄧ4"
        if c == "不" and i + 1 < len(arr) and arr[i + 1][-1] == "4":
            arr[i] = "ㄅㄨ2"
    for i in range(len(arr) - 1):
        if arr[i].endswith("3") and arr[i + 1].endswith("3"):
            arr[i] = arr[i][:-1] + "2"
    # Fold the rhotic suffix into the preceding syllable.
    for i,c in enumerate(line):
        if c == '儿' and i and arr[i-1][-1].isdigit():
            arr[i-1] = arr[i-1][:-1] + "ㄦ" + arr[i-1][-1]
            arr[i] = ""
    return "".join(arr)



import subprocess
out=Path(__file__).resolve().parents[1]
clips=out/'speech'
clips.mkdir(exist_ok=True)
cast=[(9,1.10,1.0),(86,1.14,1.04),(74,1.02,.91),(6,1.14,.92),(90,1.08,1.03)]
tracks={}
import sys
shop='--shop' in sys.argv
daily='--daily' in sys.argv
calls='--calls' in sys.argv
story=not (shop or daily or calls)
lines=json.loads((out/('shopLines.json' if shop else 'calls.json' if calls else 'daily.json' if daily else 'voices.json')).read_text())
for name,(actor,line) in lines.items():
    try: [tokens[k] for k in phones(line)]
    except KeyError as e: print(name,e); raise
for name,(actor,line) in lines.items():
    sid,speed,pitch=cast[actor]
    speed *= {"caught":1.09,"dodge":1.07,"push":1.10,"chase":1.08,"tender":.93,
              "truth":.94,"cold":.95,"sealed":.94,"opening":1.05}.get(name,1)
    rate=round(24000*pitch)
    # Keep cues sample-accurate through changes of pace between phrases.
    if shop or story:
        import re
        # Preserve the model's internal phrasing. At a cut, shorten only
        # silent 25ms frames and their matching alignment counts.
        takes=[]
        for i,chunk in enumerate(re.findall(r'[^。！？]+[。！？]?',line)):
            pace=(1.11,1.06,1.09,1.04,1.07)[actor]
            if story:
                pace=(1.05,1.07,1.04,1.08,1.03)[actor]
                if chunk in ("是我爸。","没声儿。","我叫小周。","对，是我。"): pace*=.91
                if i and name in ("call","truth","tender","sealed","reveal","cold"): pace*=.96
                if chunk.endswith('？') and name in ("caught","push","slip","dodge"): pace*=1.04
            if chunk.endswith('！'): pace*=1.07
            if chunk.endswith('？'): pace*=.986
            w,d,t=read(chunk,sid,speed*pace)
            blocks=w.reshape(-1,600)
            loud=np.flatnonzero(np.max(np.abs(blocks),axis=1)>.007)
            if loud.size:
                before=min(int(d[0])-1,max(0,int(loud[0])-2))
                after=min(int(d[-1])-1,max(0,len(blocks)-int(loud[-1])-6))
                d[0]-=before
                d[-1]-=after
                w=w[600*before:len(w)-600*after]
            takes.append((w,d,t))
        wave=np.concatenate([w for w,_,_ in takes])
        dur=np.concatenate([d for _,d,_ in takes])
        ph="  ".join(t for _,_,t in takes)
    else:
        wave,dur,ph=read(line,sid,speed)
    assert wave.size==dur.sum()*600 and len(ph)+2==len(dur)
    rms=np.sqrt(np.mean(wave.reshape(-1,600)**2,axis=1))
    energy=np.clip(rms/np.percentile(rms,94),0,1)
    shape=[]
    for i,n in enumerate(dur):
        c=(' '+ph+' ')[i]
        code=0 if c in 'ㄅㄆㄇ ,.!?' else 1 if c in 'ㄨㄩㄛ中欧又元' else 2 if c in 'ㄚㄞㄠㄢㄤ' else 3
        if c.isdigit(): code=shape[-1] if shape else 0
        shape.extend([code]*int(n))
    frames=[int(energy[i]*63)*4+code for i,code in enumerate(shape)]
    tracks[name]=[rate,frames]
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(rate),'-ac','1','-i','-','-af','highpass=f=78,equalizer=f=2400:t=q:w=1:g=2,loudnorm=I=-18:TP=-2:LRA=8','-ar','24000','-b:a','64k',str(clips/(name+'.mp3'))],input=wave.tobytes(),check=True)
    print(name,len(wave)/rate,flush=True)
result = out/('shopCues.json' if shop else 'callCues.json' if calls else 'dailyCues.json' if daily else 'speech.json')
result.write_text(json.dumps(tracks,separators=(',',':'))+'\n')
