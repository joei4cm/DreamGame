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
    arr = [lex[c] for c in line]
    for i, c in enumerate(line):
        pair = line[i : i + 2]
        if (
            c == "地"
            and pair not in ("地上", "地方")
            and line[i - 1] in "悄慢急轻实真易"
        ):
            pass
        elif c == "地":
            arr[i] = "ㄉㄧ4"
        if c == "担" and line[i - 1] == "重":
            arr[i] = "ㄉㄢ4"
        if c == "舍" and line[i - 1] == "邻":
            arr[i] = "ㄕㄜ4"
        if c == "卷" and line[i - 1] in "书这":
            arr[i] = "ㄐ元4"
        if c == "得" and line[i - 1] in "想复罗":
            arr[i] = "ㄉㄜ2"
        if c == "得" and pair == "得看":
            arr[i] = "ㄉㄟ3"
        if pair == "一行":
            arr[i + 1] = "ㄏㄤ2"
        if pair == "背的":
            arr[i] = "ㄅㄟ1"
        if pair == "火车":
            arr[i + 1] = "ㄔㄜ1"
        if pair == "重新":
            arr[i] = "ㄔ中2"
        if pair == "善行":
            arr[i + 1] = "ㄒ应2"
        if pair == "为我":
            arr[i] = "为4"
        if pair == "成为":
            arr[i + 1] = "为2"
        if pair == "应许":
            arr[i] = "应4"
        if c == "一" and i + 1 < len(arr) and line[i - 1] != "第":
            if arr[i + 1][-1] == "4":
                arr[i] = "ㄧ2"
            elif arr[i + 1][-1] in "123":
                arr[i] = "ㄧ4"
        if c == "不" and i + 1 < len(arr) and arr[i + 1][-1] == "4":
            arr[i] = "ㄅㄨ2"
    for i in range(len(arr) - 1):
        if arr[i].endswith("3") and arr[i + 1].endswith("3"):
            arr[i] = arr[i][:-1] + "2"
    return "".join(arr)


# Speaker, reading pace, pitch factor, performance.
cast = {
    "基督徒": (84, 1.08, 0.94, "weary"),
    "传道者": (68, 0.95, 0.98, "grave"),
    "易迁": (65, 1.21, 1.04, "eager"),
    "盼望": (90, 1.04, 1, "gentle"),
    "忠信": (74, 1.15, 0.94, "firm"),
    "善意": (78, 1.12, 0.92, "gentle"),
    "亚玻伦": (68, 1.12, 0.73, "wrath"),
    "绝望巨人": (74, 1.09, 0.78, "wrath"),
    "帮助": (82, 1.25, 0.94, "firm"),
    "警醒": (86, 1.12, 0.92, "firm"),
    "牧人知识": (94, 1.07, 0.92, "grave"),
    "解经者": (96, 1.08, 0.91, "gentle"),
    "浮华商人": (87, 1.28, 1.02, "eager"),
    "底马": (80, 1.15, 0.99, "eager"),
    "光明使者": (78, 1.02, 1.02, "gentle"),
    "洒水的使女": (9, 1.09, 1, "gentle"),
    "绝望巨人之妻": (6, 0.97, 0.86, "grave"),
    "固执": (99, 1.13, 0.92, "wrath"),
    "健谈": (80, 1.28, 1.02, "eager"),
    "无知": (86, 1.18, 1.02, "eager"),
    "嫉妒": (92, 1.2, 0.96, "wrath"),
    "迷信": (65, 1.05, 0.91, "firm"),
    "献媚": (98, 1.16, 1.06, "eager"),
    "牧人经验": (68, 1.03, 1.04, "grave"),
    "牧人诚实": (82, 1.13, 0.95, "firm"),
    "扫屋人": (87, 1.21, 0.94, "gentle"),
    "形式": (78, 1.13, 0.92, "firm"),
    "假善": (94, 1.12, 0.95, "firm"),
    "疑惧": (101, 1.25, 1.05, "eager"),
    "私图": (90, 1.14, 0.91, "eager"),
}
import subprocess as sp, sys

out = Path(sys.argv[1])
(out / "voices").mkdir(exist_ok=True)
lines = json.loads(sp.check_output(["node", str(out / "tools/lines.mjs")]))
for idx, (line, name) in enumerate(lines.items()):
    if idx % int(sys.argv[3]) != int(sys.argv[2]):
        continue
    num = str(idx).zfill(3)
    info = Path(num + ".json")
    file = out / "voices" / (num + ".mp3")
    if info.exists() and file.exists() and line in json.loads(info.read_text()):
        continue
    sid, pace, pitch, style = cast[name]
    wave, dur, ph = read(line, sid, pace)
    assert wave.size == 600 * dur.sum() and len(dur) == len(ph) + 2
    assert np.max(abs(wave)) > 0.04
    rms = np.sqrt(np.mean(wave.reshape(-1, 600) ** 2, axis=1))
    levels = np.clip(rms / np.percentile(rms, 93), 0, 1)
    rate = int(24000 * pitch)
    fx = "highpass=f=78,equalizer=f=2400:t=q:w=1:g=2"
    if name in ("亚玻伦", "绝望巨人"):
        fx += ",aecho=0.8:0.88:37|116:0.36|0.19,bass=g=4"
    if name == "光明使者":
        fx += ",aecho=0.84:0.89:97|156:0.21|0.1"
    fx += ",loudnorm=I=-18:TP=-2:LRA=8"
    sp.run(
        [
            "ffmpeg",
            "-y",
            "-loglevel",
            "error",
            "-f",
            "f32le",
            "-ar",
            str(rate),
            "-ac",
            "1",
            "-i",
            "-",
            "-af",
            fx,
            "-ar",
            "24000",
            "-b:a",
            "56k",
            str(file),
        ],
        input=wave.tobytes(),
        check=True,
    )
    info.write_text(
        json.dumps(
            {
                line: [
                    num,
                    name,
                    style,
                    rate,
                    ph,
                    dur.astype(int).tolist(),
                    (levels * 99).astype(int).tolist(),
                ]
            },
            ensure_ascii=False,
        )
    )
    print(num, name, len(wave) / rate, flush=True)
