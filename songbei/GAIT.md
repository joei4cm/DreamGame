# 松北往事 · 真人动作资料

动作来自 [CMU Graphics Lab Motion Capture Database](http://mocap.cs.cmu.edu/)，采用 Bruce Hahne（cgspeed）2010 年转换的 MotionBuilder BVH。根据[这套转换的使用说明](https://github.com/una-dinosauria/cmu-mocap/blob/09a07f54f3bbb58797325f009282d0b2048a2871/READMEFIRST.txt#L169-L183)，CMU 允许全球研究和商业使用，转换者未施加额外限制。

> The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.

## 采用的片段

[固定版本的数据目录](https://github.com/una-dinosauria/cmu-mocap/tree/09a07f54f3bbb58797325f009282d0b2048a2871/data)中的相对路径如下。帧号从去掉开头 T 姿势后的 0 开始，采样率为 120 Hz。

| BVH | 取样帧 | 使用方式 |
| --- | --- | --- |
| 007/07_01.bvh | 120–249 | 步行的重心转移、抬肩与左右上臂、前臂方向 |
| 016/16_15.bvh | 60–199 | 较慢步行的脊柱和髋部运动、手臂摆幅 |
| 009/09_02.bvh | 27–117 | 跑动时的肩髋反向旋转、前倾和肘腕轨迹 |
| 016/16_55.bvh | 68–139 | 另一段跑步的摆臂和头部稳定 |
| 007/07_12.bvh | 78–182 | 快步时头、肩、肘腕和骨盆的相对运动 |
| 008/08_01.bvh | 137–259 | 另一段步行，提取肩肘腕方向 |
| 009/09_03.bvh | 25–116 | 跑步时躯干前倾和双臂的非对称摆动 |
| 014/14_31.bvh | 113–324、786–980 | 坐矮凳与起身，分开采样髋高、弯腰与扶手动作 |
| 080/80_03.bvh | 424–470 | 模拟射击的肩、肘与持枪手漂移和回正 |
| 016/16_17.bvh | 0–134 | 步行时髋部和肩线的独立旋转、脚踝回收与手摆 |
| 009/09_01.bvh | 34–122 | 跑步时重心、腕部、肩线和脚跟的相位 |
| 002/02_01.bvh | 69–199 | 步行的踝、足尖、手腕、重心与躯干扭转 |
| 002/02_03.bvh | 5–99 | 奔跑步态，与步行按速度混合 |
| 013/13_17.bvh | 342–382、3341–3410、1032–1087 | 刺拳、直拳、摆拳的肩转和伸拳节奏 |
| 139/139_05.bvh | 136–170 | 拔枪时腕部上升 |
| 079/79_96.bvh | 292–337 | 射击时支撑手回缩 |
| 127/127_26.bvh | 43–133 | 跨越时先抬膝，再收后脚 |

`gaitData.js` 仅保存提取的数值曲线。骨骼比例、地面接触、翻墙撑手、双手握持和击中判定由游戏求解。上下车将坐起轨迹与门把手、门槛、方向盘和座高约束相结合。演员原片中只有矮凳，跨门与转身由游戏计算。射击片段是演员的模拟动作，命中与弹道仍以游戏判定为准。

## 可选重建

把表中 BVH 按原文件名放在同一目录，保留原换行符。使用 Python 3、NumPy 和 SciPy，在游戏目录运行下列命令。脚本按 SHA-256 校验输入。平常构建及游玩均无需下载原始动捕。

```sh
python3 tools/reach.py /path/to/bvh > /tmp/songbei-reach.js && cmp reachData.js /tmp/songbei-reach.js
python3 tools/performance.py /path/to/bvh > /tmp/songbei-performance.js && cmp performanceData.js /tmp/songbei-performance.js
python3 tools/gait.py /path/to/bvh > /tmp/songbei-gait.js && cmp gaitData.js /tmp/songbei-gait.js
python3 tools/locomotion.py /path/to/bvh > /tmp/songbei-stride.js && cmp strideData.js /tmp/songbei-stride.js
node --test neighbours.test.js gait.test.js humanPose.test.js boarding.test.js
```

足底接触用行进距离驱动。离开固定着地点后，以原片段中脚跟回摆的最远处为终点平滑过渡，避免支撑脚在地面来回滑动。转身按最短角度逐渐转向，持枪时保留独立上身瞄准和横移。

## 角色重绑定

`tools/reach.py` 从 07_12、08_01、09_03 和 09_01 分别截取 [78,182)、[137,259)、[25,116)、[33,122) 帧。把右脚落地对齐，保留同一次采集中的双侧肩、肘、腕相对方向，重采样为每周期 48 帧。八套肩宽、上臂与前臂长度、步态混合比例、侧移幅度和躯干扭转见 `performance.js`。八名角色使用这四段真人动捕，不代表有八位单独录制的动作演员。

## 室内动作

同一 CMU 数据目录中，`013/13_09.bvh` 的饮用动作提供手腕相对肩部的升降曲线，`018/18_08.bvh` 的第 1320 到 1959 帧提供说话时双手相对于双肩的三轴偏移。把两个文件放在同一目录，执行 `python3 -B tools/shopMotion.py /资料目录 > shopTake.js`。脚本校验源文件并分别降采样为 20 Hz 和 24 Hz。游戏对曲线进行缩放，用角色自己的臂长解算肘部。端杯时杯子跟随手腕，接话时停下饮用动作。

## 步态中的重心转移

将上表新增四个 BVH 按文件名放在同一目录。从 songbei 执行 `python3 tools/weightShift.py /path/to/bvh > weightData.js`，脚本会核验 SHA-256。去掉初始 T 姿势后，以右脚相对骨盆前伸的峰值对齐一整个步态周期。每段保留 48 个采样点，走、跑各用两组肩髋与手臂同步的动作。按人物体型混合四段记录和原有手臂轨迹。脚掌前后位移沿用游戏内的距离计时，保证踏雪、落脚音效和角色移动使用同一相位。

## 转肩、稳头与格斗轨迹

沿用上面的 CMU Graphics Lab 与 cgspeed 授权及固定版本。新增 [08_02](https://github.com/una-dinosauria/cmu-mocap/blob/09a07f54f3bbb58797325f009282d0b2048a2871/data/008/08_02.bvh) 步行的第 70–193 帧、[09_05](https://github.com/una-dinosauria/cmu-mocap/blob/09a07f54f3bbb58797325f009282d0b2048a2871/data/009/09_05.bvh) 跑动的第 33–123 帧。根据相邻两次右脚前伸峰值划分周期，分离锁骨相对胸廓的滑动、头部侧倾和肩髋对转。步速由游戏中的移动距离决定。

重新采样 13_17 上表的三次出拳，提取出拳手横移、抬肘、非出拳手护脸和头部闪避。去掉起手、接触、回防三点之间的线性分量，让左右手共用一套击中时刻。放入上述三份原始 BVH，执行 `python3 -B tools/carry.py /资料目录 > carryData.js`，再执行 `node --test carry.test.js brawl.test.js contactGait.test.js`。
