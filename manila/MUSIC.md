# 配乐与采样

《季风回航》是 32 小节的 6/8 拍原创曲。海上航行加入跳弓、手鼓和铃鼓，海盗行动改用弓弦与圆号，竞拍与出航可听到不同的配器。

乐曲为本项目原创。真实单音来自 [VS Chamber Orchestra · Community Edition](https://github.com/sgossner/VSCO-2-CE/tree/440300901dfe9275fd84e0b7763af1f8443ae62e)。录制 Sam Gossner、Simon Dalzell，采样剪辑 Elan Hickler / Soundemote。[CC0 1.0](https://github.com/sgossner/VSCO-2-CE/blob/440300901dfe9275fd84e0b7763af1f8443ae62e/LICENSE)。没有使用既有乐曲的录音。

浏览器首次解锁音频后才请求本地 `ensemble.mp3`。这是乐器单音库，每段占 2.25 秒。运行时按谱面音高选取最近的样本并适度变调，在独立的声像和包络上混音。样本不可用时保留合成声。下表中的文件次序与代码中的索引一致。音高以实际频谱核对，部分乐器的原始文件名与标准八度编号不同。

## 自行生成

下载上面版本的 VSCO 2 CE，保留目录结构。安装 Python 3、NumPy、SciPy 和带 libmp3lame 的 FFmpeg。把下面代码保存为临时脚本，进入本游戏目录后运行 `python3 /path/to/pack.py /path/to/VSCO-2-CE`。它会验证每个原始文件的 Git 对象摘要、截取起音、调整电平、淡出并写出音库。常规构建直接复制随附的音库。

```python
sources = {
  "Strings/Cello Section/pizzT/pizzT_A2_v2_RR1.wav": "72e0f0d5d328ff59c7b0227a451c1a226b892265",
  "Strings/Cello Section/pizzT/pizzT_C1_v2_RR1.wav": "e863415fcc1daf43bb56c7ad2990774f66c1cb98",
  "Strings/Cello Section/pizzT/pizzT_D2_v2_RR1.wav": "55891f1ec98c1742b27e0b7565c0ef2f027e9bbc",
  "Strings/Cello Section/pizzT/pizzT_G1_v2_RR1.wav": "9e6b7510899020e0deffdf7cd84ebc207057ec27",
  "Strings/Cello Section/susvib/susvib_A2_v1_1.wav": "76df6b474aff133b2ac9d96bf2466cb6fd865c72",
  "Strings/Cello Section/susvib/susvib_D2_v1_1.wav": "8076f809d4f6a8057f3835e12d22751a25e39252",
  "Strings/Cello Section/susvib/susvib_G1_v1_1.wav": "42a2731d11a4749c3026f0618e21a8c9370c2024",
  "Brass/F Horn/sus/MOHorn_sus_A2_v2_1.wav": "5ea35c7b0bf50d85195ba726380e611817f4ba9a",
  "Brass/F Horn/sus/MOHorn_sus_C3_v2_1.wav": "9f89dc248404a1a1e0240035ac5fa55c89e9c9cd",
  "Brass/F Horn/sus/MOHorn_sus_D2_v2_1.wav": "665f09cf0fe70efdcec1d93b064d5a5a32d6ebe0",
  "Brass/F Horn/sus/MOHorn_sus_G1_v2_1.wav": "e09ff9550c6ed4b660baeaba5497040ca7add35e",
  "Strings/Violin Section/Spic/VlnEns_Spic_A3_v2_rr1.wav": "fb4ac5e085c3d9e4a0623247a74004cbd8881f9b",
  "Strings/Violin Section/Spic/VlnEns_Spic_D3_v2_rr1.wav": "4894f893f93143180d5234212d0440110dac0b8f",
  "Strings/Violin Section/Spic/VlnEns_Spic_E4_v2_rr1.wav": "f95512f43f61703daa2c436071627ef6b7bb6a9d",
  "Strings/Solo Violin/Arco Vib/LLVln_ArcoVib_A3_p.wav": "7122b440f4dbd148a81319fca1d04a550710cef3",
  "Strings/Solo Violin/Arco Vib/LLVln_ArcoVib_A4_p.wav": "e8667671328e1cfcd769a7624c26fac133ad7b0f",
  "Strings/Solo Violin/Arco Vib/LLVln_ArcoVib_E4_p.wav": "99279ebc21258ab48aae6eb63d1eb7538f28d306",
  "Strings/Solo Violin/Arco Vib/LLVln_ArcoVib_E5_p.wav": "670865e19772aceab538850ea7a0d1a86024d955",
  "Woodwinds/Flute/susvib/LDFlute_susvib_A3_v1_1.wav": "1e8972d4e28dbf8b48e348b93c7862f29b0edfab",
  "Woodwinds/Flute/susvib/LDFlute_susvib_A4_v1_1.wav": "1202232193c565a79618a1696913714e9fe1ad20",
  "Woodwinds/Flute/susvib/LDFlute_susvib_E3_v1_1.wav": "ee1008bf0f9dde16d2c584b0cca67fc79889d298",
  "Woodwinds/Flute/susvib/LDFlute_susvib_E4_v1_1.wav": "19c052eab97d1e823fd7d8344c05d94dc7dd4733",
  "Woodwinds/Flute/susvib/LDFlute_susvib_E5_v1_1.wav": "14e407aa2cfd07b98585ebf7963d3c30be6f85dc",
  "VSCO 1 Percussion/varWood/tambourine_Down.wav": "4c08e52bb7d88e0d6bb10156fd3e016b35f6d0c0",
  "VSCO 1 Percussion/varWood/wood_click_mp.wav": "f625cb9b072b8a88ad588f8c125654f31e8c36cb",
  "VSCO 1 Percussion/drums/other/ethnic/giant/hand/EthnicLargeHand_hit_mp_1.wav": "9fb7144ff86e2b882a470dd82d46dd8826ca2bcb",
  "Percussion/Glock/glock_medium_G4.wav": "a7d9ca6c68e4c56327d83f0653ee3e16e4810265"
}
import hashlib, json, pathlib, subprocess, sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly

base = pathlib.Path(sys.argv[1])
clips = []
for name, oid in sources.items():
    f = base / name
    data = f.read_bytes()
    header = b'blob ' + str(len(data)).encode() + bytes(1)
    assert hashlib.sha1(header + data).hexdigest() == oid
    rate, x = wavfile.read(f)
    x = x.astype(float)
    if x.ndim > 1:
        x = x.mean(axis=1)
    x /= abs(x).max()
    start = max(0, np.flatnonzero(abs(x) > .06)[0] - int(rate * .01))
    x = resample_poly(x[start:start + int(rate * 2.17)], 32000, rate)
    x *= min(.95 / abs(x).max(), .19 / np.sqrt((x[:16000] ** 2).mean()))
    x[:50] *= np.linspace(0, 1, 50)
    x[-2304:] *= np.linspace(1, 0, 2304)
    clip = np.zeros(72000)
    clip[1024:1024+len(x)] = x
    clips.append(clip)
pcm = np.concatenate(clips).astype('<f4').tobytes()
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','32000','-ac','1',
                '-i','-','-codec:a','libmp3lame','-b:a','112k','ensemble.mp3'],
               input=pcm, check=True)

```
