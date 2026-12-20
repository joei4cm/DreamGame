# 法朵之家 · 唱片与吉他二重奏

## 三张历史录音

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

“上一首”和“下一首”在唱片间循环。“人声轮播”只轮播前两张演唱，偏好以 `fado.vocals` 存在本机。仍可单独点播 1922 年的器乐，播完继续轮播演唱。手选吉他曲会暂停唱片轮播。历史唱片播放时对 3.75 kHz 以上的噪声做轻度衰减，在约 1.46 kHz 略提人声清晰度，不改变唱速。不能把旧唱片中的伴奏和人声单独分离。

## 1904 年里斯本旧谱

旋律取自 Alberto Pimentel 编著的《A triste canção do sul：Subsidios para a Historia do Fado》（里斯本，Livraria Central，1904）。[1904 年印本扫描][scan]由 Internet Archive 提供。[数字版][text]由 Jude Eyelander 与 Online Distributed Proofreading Team 整理。[版次及版权元数据][meta]标明美国公版。下表对应数字版的影印页与校对谱标识，便于逐曲核对。1904 是收录出版年份，各曲创作年代不同。

| 游戏曲名 | 葡语谱名 | 对照谱 | 游戏编配 |
| --- | --- | --- | --- |
| 小夜曲 | Fado Serenata | i012AUDIO | Augusto Hylario 作曲。尼龙弦分解和弦托起高音旋律，中段转入小调色彩。 |
| 塞韦拉之歌 | Fado da Severa | i009 | 同音轻轮奏填在长音之间，和弦扫过之后留出停顿。 |
| 水手之歌 | Fado do Marinheiro | music35 | 单旋律配上交替低音，第二遍改用分解和弦和低八度回应。 |
| 街头快板 | Fado Corrido | i005_i006 | 小调开场，转大调时改变触弦方向，以快速八度句收束。 |
| 低泣 | Fado Choradinho | i007AUDIO | 低音错开旋律的呼吸，第一段在低弦复奏。 |
| 维米奥索伯爵 | Fado do Conde de Vimioso | i010 | 保留两段不同的旋律动机，强调拇指低音和弱拍回应。 |
| 最后一曲 | O Ultimo Fado | i013 | Augusto Hylario 作曲。四段调性色彩转折配短倚音和延长收尾。 |

以上七首为游戏中的器乐重编。按书中旧旋律和[对照谱][score]编辑音高与节奏，选取主要段落，另写吉他伴奏、和弦配置、奏法与反复。没有打包数字版的 MP3、图像、MXL 文件或任何现代演唱。旧谱不等于真人演唱录音，也不推定同名现代录音具有公版授权。每小节分八个十六分音符位置，旋律和演奏算法均见 `folios.js`。

[scan]: https://archive.org/details/tristecanodo00pimeuoft
[text]: https://www.gutenberg.org/ebooks/71274
[meta]: https://github.com/GITenberg/A-triste-cancao-do-sul-subsidios-para-a-historia-do-fado_71274/blob/fc74cf39b9a379e0defcf970b47c42fdf3b97f6e/metadata.yaml
[score]: https://github.com/GITenberg/A-triste-cancao-do-sul-subsidios-para-a-historia-do-fado_71274/tree/fc74cf39b9a379e0defcf970b47c42fdf3b97f6e/71274-h/music

## 原创器乐与两组曲目共用的采样

六首原创器乐曲的旋律、和声、变奏和时间安排见 audio.js。尼龙弦伴奏和钢弦旋律分别使用下列音源。两组曲目都使用普通钢弦采样模拟里斯本式葡萄牙吉他的六组复弦。模拟定弦由低至高为 D3/D4、A3/A4、B3/B4、E4/E4、A4/A4、B4/B4。每对弦有约 6–11 毫秒时差，前三组相差八度，后三组同音略错调。弹到同一组弦时抑制前音，换弦保留余音。重复拨弦改变力度和亮度，长音加入微颤与滑音。效果来自音色模拟，未使用葡萄牙吉他实录。

两位吉他手分别按钢弦与尼龙弦的实时拨奏时刻和力度摆臂。包括旧谱在内的十三首吉他曲都没有人声，歌手在这些曲目中不开口。两组器乐与唱片分开播放。

guitars.mp3 contains edited samples from [Tone.js Instruments by N. Brosowsky](https://github.com/nbrosowsky/tonejs-instruments/tree/622c2f1c32c8cfce4158ddc3eb26e518ddef37e5/samples), used under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). [Original credits and license](https://github.com/nbrosowsky/tonejs-instruments/blob/622c2f1c32c8cfce4158ddc3eb26e518ddef37e5/README.md). The same license applies to the edited sample bank.

Source MP3s were converted to mono 32 kHz, trimmed at the attack, level balanced, faded out, concatenated in 2.5-second slices and re-encoded at 112 kbps. Slice order in samples/ is

- guitar-nylon — E2 A2 D3 G3 B3 E4 A4
- guitar-acoustic — E3 G3 B3 D4 F4 A4 C5 D5
