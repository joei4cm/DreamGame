# 环球旅行家 · 城市配乐

每个地点使用独立编写的八音主题，排列在 postcards.js 的地名之后，0 为休止。music.js 把主题展开为十六小节的主奏、变奏、伴奏与低音。上海《外滩夜航》采用萨克斯与摇摆节奏，莫斯科《白桦暮色》采用小调弦乐。游戏没有收录《夜上海》《莫斯科郊外的晚上》的曲谱或录音。

乐器采样来自 [Tone.js Instruments by N. Brosowsky](https://github.com/nbrosowsky/tonejs-instruments/tree/622c2f1c32c8cfce4158ddc3eb26e518ddef37e5/samples)，见[原作者及许可](https://github.com/nbrosowsky/tonejs-instruments/blob/622c2f1c32c8cfce4158ddc3eb26e518ddef37e5/README.md)。原采样及处理后的 instruments.mp3 均依 [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) 使用。FFmpeg 去除起始静音、补齐或裁为 2.4 秒、尾部淡出、响度调整、转单声道 32 kHz 后按以下顺序连接，整体转为 MP3 112 kbps。

```
piano/C3
piano/C4
piano/A4
guitar-acoustic/C3
guitar-acoustic/C4
guitar-acoustic/A4
harp/C3
harp/D4
harp/A4
flute/C4
flute/A4
cello/A3
cello/C4
cello/A4
saxophone/C4
saxophone/A4
clarinet/D4
clarinet/As4
violin/C4
violin/A4
xylophone/G4
xylophone/C5
contrabass/A2
contrabass/E3

```
