# 配乐与采样

乐曲为本项目原创。真实单音来自 [VS Chamber Orchestra · Community Edition](https://github.com/sgossner/VSCO-2-CE/tree/440300901dfe9275fd84e0b7763af1f8443ae62e)。录制 Sam Gossner、Simon Dalzell，采样剪辑 Elan Hickler / Soundemote。[CC0 1.0](https://github.com/sgossner/VSCO-2-CE/blob/440300901dfe9275fd84e0b7763af1f8443ae62e/LICENSE)。没有使用既有乐曲的录音。

浏览器首次解锁音频后才请求本地 `ensemble.mp3`。这是乐器单音库，前 23 段各占 2.25 秒，末尾 6 段为 0.75 秒短音。运行时按谱面音高选取最近的样本并适度变调，在独立的声像和包络上混音。样本不可用时保留合成声。下表中的文件次序与代码中的索引一致。音高以实际频谱核对，部分乐器的原始文件名与标准八度编号不同。

## 四天的音乐

- 第一天《鞋跟敲醒清晨》以小步波尔卡开场。单簧管和手风琴互相模仿，巴松管有时会在句尾接一句。
- 第二天《酒馆窗上的雨点》换成三拍圆舞曲。手风琴唱主旋律，长笛回答，独行时加入营火噼啪声。
- 第三天《躲在树后的鼓手》在二拍和三拍重音之间切换，取意于捷克富里安特舞曲。跳弓和木管加入营火声。
- 第四天《过桥以后》是复拍子舞曲。长笛把第一天的短句再次带回来。

手风琴通过两排轻微失谐的合成簧片与风箱包络模拟。树林、鸟鸣、营火、脚步和纸片声由短噪声纹理与音高曲线生成。独行模式减少伴奏声部，加重竖琴。每首曲谱循环时会替换主奏和应答声部。

## 验证

首次操作时调用 `Music.set(true)`，切换 `scene({day, solo})`，应听到上一段淡出，新的一段从第一小节起奏。试着抽牌、移动、招募和完成任务，确认各自的短提示声。关闭声音和切换到后台时音频上下文应暂停。离线验证可阻止音库请求，确认基础旋律、脚步和提示声仍可播放。

## 自行生成

下载上面版本的 VSCO 2 CE，保留目录结构。安装 Python 3、NumPy、SciPy 和带 libmp3lame 的 FFmpeg。把下面代码保存为临时脚本，进入本游戏目录后运行 `python3 /path/to/pack.py /path/to/VSCO-2-CE`。它会验证每个原始文件的 Git 对象摘要、截取起音、调整电平、淡出并写出音库。常规构建直接复制随附的音库。

```python
sources = {
  "Strings/Harp/KSHarp_A4_mf.wav": "acbece38a84e886cb5516e0f29d6ff5d38900fe1",
  "Strings/Harp/KSHarp_C3_mf.wav": "20e91e167e86132bb16601f682c90444779d8a23",
  "Strings/Harp/KSHarp_C5_mf.wav": "748b4b1366616972c2a22e81fc48a86178801c45",
  "Strings/Harp/KSHarp_D4_mf.wav": "342eec5072e2c0a7fb7cb03b6f5b46d84ed6ac69",
  "Strings/Harp/KSHarp_E5_mf.wav": "20675907d698db011d0c8bc72cf9af4e7a1ac971",
  "Strings/Harp/KSHarp_G3_mf.wav": "a2f7fcc2bce81d039d9c0c529a94159f589f36e1",
  "Strings/Cello Section/pizzT/pizzT_A2_v2_RR1.wav": "72e0f0d5d328ff59c7b0227a451c1a226b892265",
  "Strings/Cello Section/pizzT/pizzT_C1_v2_RR1.wav": "e863415fcc1daf43bb56c7ad2990774f66c1cb98",
  "Strings/Cello Section/pizzT/pizzT_D2_v2_RR1.wav": "55891f1ec98c1742b27e0b7565c0ef2f027e9bbc",
  "Strings/Cello Section/pizzT/pizzT_G1_v2_RR1.wav": "9e6b7510899020e0deffdf7cd84ebc207057ec27",
  "Woodwinds/Clarinet/susLong/DCClar_susLong_A#3_v2_rr1_sum.wav": "c80415402c31b050eb51796e17fba541a24a57a0",
  "Woodwinds/Clarinet/susLong/DCClar_susLong_A#4_v2_rr1_sum.wav": "4250227b229f8f94ea73ecb3ff4e996bfa1cf91b",
  "Woodwinds/Clarinet/susLong/DCClar_susLong_D3_v2_rr1_sum.wav": "dfffae60b3793d9687b2cb2c9b3850f593c723c6",
  "Woodwinds/Clarinet/susLong/DCClar_susLong_D4_v2_rr1_sum.wav": "9efaf747591d3c39b7b6e87a077963a1ac71ae45",
  "Woodwinds/Flute/susvib/LDFlute_susvib_A3_v1_1.wav": "1e8972d4e28dbf8b48e348b93c7862f29b0edfab",
  "Woodwinds/Flute/susvib/LDFlute_susvib_A4_v1_1.wav": "1202232193c565a79618a1696913714e9fe1ad20",
  "Woodwinds/Flute/susvib/LDFlute_susvib_E3_v1_1.wav": "ee1008bf0f9dde16d2c584b0cca67fc79889d298",
  "Woodwinds/Flute/susvib/LDFlute_susvib_E4_v1_1.wav": "19c052eab97d1e823fd7d8344c05d94dc7dd4733",
  "Woodwinds/Flute/susvib/LDFlute_susvib_E5_v1_1.wav": "14e407aa2cfd07b98585ebf7963d3c30be6f85dc",
  "Strings/Violin Section/Spic/VlnEns_Spic_A3_v2_rr1.wav": "fb4ac5e085c3d9e4a0623247a74004cbd8881f9b",
  "Strings/Violin Section/Spic/VlnEns_Spic_D3_v2_rr1.wav": "4894f893f93143180d5234212d0440110dac0b8f",
  "Strings/Violin Section/Spic/VlnEns_Spic_E4_v2_rr1.wav": "f95512f43f61703daa2c436071627ef6b7bb6a9d",
  "Percussion/Glock/glock_medium_G4.wav": "a7d9ca6c68e4c56327d83f0653ee3e16e4810265",
  "Woodwinds/Bassoon/stac/PSBassoon_A1_v1_rr1.wav": "cd178513ae9774f303d9436a0335d7f66ae5e4f5",
  "Woodwinds/Bassoon/stac/PSBassoon_C2_v1_rr1.wav": "b79049b29c83c481c5000af8103d506cb42dd32b",
  "Woodwinds/Bassoon/stac/PSBassoon_C3_v1_rr1.wav": "d2c2b2d05947226c4b77bb48af6cc3ce33602a24",
  "Woodwinds/Bassoon/stac/PSBassoon_E3_v1_rr1.wav": "cf0656d519a542051f1e831ae0945ba8d25b4fb9",
  "Woodwinds/Bassoon/stac/PSBassoon_G2_v1_rr1.wav": "4cabb830d1d6595fd57f88c214cb19fa061215d3",
  "VSCO 1 Percussion/varWood/wood_click_mp.wav": "f625cb9b072b8a88ad588f8c125654f31e8c36cb"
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
    if len(clips)>=23: x = x[:21760]
    x *= min(.95 / abs(x).max(), .19 / np.sqrt((x[:16000] ** 2).mean()))
    x[:50] *= np.linspace(0, 1, 50)
    x[-2304:] *= np.linspace(1, 0, 2304)
    clip = np.zeros(72000 if len(clips)<23 else 24000)
    clip[1024:1024+len(x)] = x
    clips.append(clip)
pcm = np.concatenate(clips).astype('<f4').tobytes()
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','32000','-ac','1',
                '-i','-','-codec:a','libmp3lame','-b:a','112k','ensemble.mp3'],
               input=pcm, check=True)

```
