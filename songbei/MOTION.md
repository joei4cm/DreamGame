# 松北往事 · 街头动作

项目沿用[此前的走跑、出拳、拔枪和翻越动捕](GAIT.md)，本次另取了四段真人表演。来源为 [CMU Graphics Lab Motion Capture Database](http://mocap.cs.cmu.edu/)，由 Bruce Hahne（cgspeed）转换成 MotionBuilder BVH。根据[转换版使用说明第 169–183 行](https://github.com/una-dinosauria/cmu-mocap/blob/09a07f54f3bbb58797325f009282d0b2048a2871/READMEFIRST.txt#L169-L183)，原数据可在全球用于研究和商业项目，转换者没有添加限制。

> The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.

## 新增片段

帧号从跳过开头 T 姿势后的第 0 帧起算，原始采样率 120 Hz。链接指向使用的固定版本。

| BVH | 原帧区间 | 在游戏里看到的动作 |
| --- | --- | --- |
| [111_01](https://raw.githubusercontent.com/una-dinosauria/cmu-mocap/09a07f54f3bbb58797325f009282d0b2048a2871/data/111/111_01.bvh) | 191–365 | 举枪倒退时脚尖先探地，膝盖随重心前后移动 |
| [111_26](https://raw.githubusercontent.com/una-dinosauria/cmu-mocap/09a07f54f3bbb58797325f009282d0b2048a2871/data/111/111_26.bvh) | 400–577 | 横向挪步时先开步再收脚，左右方向镜像使用 |
| [111_36](https://raw.githubusercontent.com/una-dinosauria/cmu-mocap/09a07f54f3bbb58797325f009282d0b2048a2871/data/111/111_36.bvh) | 421–572 | 街坊抱箱行走时的脚步、肩转、腕部起伏与前后位移 |
| [80_03](https://raw.githubusercontent.com/una-dinosauria/cmu-mocap/09a07f54f3bbb58797325f009282d0b2048a2871/data/080/80_03.bvh) | 390–462 | 开枪时肩部延迟回缩，与原有腕部后坐错开 |

游戏只载入离线提取的数值。每组步态 32 帧，肩部后坐 25 帧，按角色位移或武器冷却时间连续插值。脚步由实际行进距离驱动。一脚跨出的基准距离为步行 0.94 米、冲刺 1.79 米、横移 0.62 米、后退 0.728 米。斜向移动会混合相邻步态，摇杆未推到底时会缩短步长。脚落地后，在支撑段内抵消角色的水平位移。

掩体半蹲、起停惯性、关节约束、手枪换匣、双管逐发装填和扳手操作使用程序动作。弹匣、弹壳和握点跟随同一个武器坐标系，手腕随之求解。动画跟随游戏已有的装填、打断、弹药消耗和命中时钟，不会改变游戏判定。

## 实测与重建

- 徒步按 **Z** 拔枪，**L** 进入自由瞄准，横走、倒退和斜后退时观察支撑脚。**K** 开火，**U** 换弹，观察两只手的分工。切换已购买的双管后按 **U**，第一发装入即可打断。到《第二辆车》的对峙现场切换掩体，看半蹲时脚跟和枪口的位置。
- 日常构建无需下载。要重建曲线，保留上述四个文件名及原始换行符，放进同一目录。安装 Python 3、NumPy、SciPy，在本游戏目录执行下列命令。脚本先校验原文件，再输出曲线。

```sh
python3 -B tools/stance.py /path/to/bvh > /tmp/songbei-stance.js
cmp stanceData.js /tmp/songbei-stance.js
node --test stance.test.js gait.test.js humanPose.test.js motion.test.js standoff.test.js
```
