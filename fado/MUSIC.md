# 法朵之家 · 葡萄牙历史录音

这三张 78 转唱片数字化自美国国会图书馆 National Jukebox。下载自 [KathiraveluLab/memories 的固定版本](https://github.com/KathiraveluLab/memories/tree/18b139c4b98ffb12b6651f620d8b63eaf1de843e/assets/audio)。该版本的[来源清单](https://github.com/KathiraveluLab/memories/blob/18b139c4b98ffb12b6651f620d8b63eaf1de843e/assets/SOURCES.md)注明这三份历史录音为 [Public Domain Mark 1.0](https://creativecommons.org/publicdomain/mark/1.0/)。下表沿用清单所列的作品及人员信息。

| 曲目 | 日期 | 署名 | 游戏文件 |
| --- | --- | --- | --- |
| [Fado](https://archive.org/details/loc-jukebox-33787-fado) | 1919-08-08 | Jose Coelho da Cunha | fado1919.mp3 |
| [Fado do hylario](https://archive.org/details/loc-jukebox-20280-fado-do-hylario) | 1916-10-31 | Manuel Carvalho, Edward T. King, King's Orchestra | hilario1916.mp3 |
| [Fado sentimental](https://archive.org/details/loc-jukebox-61784-fado-sentimental) · 器乐 | 1922-04-24 | Eugenio Cibelli, Salgado do Carmo | sentimental1922.mp3 |

第三张唱片的来源文件末尾不完整。可解码音频约 184.7 秒，游戏取前 183 秒，使用 `afade=t=out:st=179:d=4` 淡出。器乐没有人声，口型轨始终为零。默认依次播放 1919、1916 和 1922 年录音。

为手机播放做了轻度去爆音、降噪、响度整理及单声道转码，保留原演唱和伴奏。使用 FFmpeg 的处理参数如下。

```sh
ffmpeg -i input.mp3 -ac 1 -ar 24000 -af "highpass=f=110,lowpass=f=5200,adeclick=w=35:t=2.6,afftdn=nr=9:nf=-30:tn=1:gs=4,loudnorm=I=-19:TP=-2:LRA=10" -b:a 80k output.mp3
```

`make_cues.py` 在开发机上以 FFmpeg、NumPy 和 SciPy 从三份游戏 MP3 再生成同名 .bin 文件。每秒 30 帧，每帧依次存开口强度、音高趋势、低音起音、上声部起音四个字节。人工标注唱段，按声谱估计细节。舞台依录音时间读取，暂停、切换和跳播不累积时间误差。混合录音中的乐队由台上的三重奏演绎，动作不对应逐字发音或精确指法。

## 原创器乐采样

六首原创器乐曲的旋律、和声、变奏和时间安排见 audio.js。尼龙弦伴奏和钢弦旋律分别使用下列音源。葡萄牙吉他的复弦效果由两路有微小时差和音差的钢弦采样模拟。这些器乐与历史唱片分开播放。

guitars.mp3 contains edited samples from [Tone.js Instruments by N. Brosowsky](https://github.com/nbrosowsky/tonejs-instruments/tree/622c2f1c32c8cfce4158ddc3eb26e518ddef37e5/samples), used under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). [Original credits and license](https://github.com/nbrosowsky/tonejs-instruments/blob/622c2f1c32c8cfce4158ddc3eb26e518ddef37e5/README.md). The same license applies to the edited sample bank.

Source MP3s were converted to mono 32 kHz, trimmed at the attack, level balanced, faded out, concatenated in 2.5-second slices and re-encoded at 112 kbps. Slice order in samples/ is

- guitar-nylon — E2 A2 D3 G3 B3 E4 A4
- guitar-acoustic — E3 G3 B3 D4 F4 A4 C5 D5
