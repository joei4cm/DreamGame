# 松北往事 · 人物素材

近景头部与眼球取自 [MakeHuman 社区 MPFB2 的模型数据](https://github.com/makehumancommunity/mpfb2/tree/30c159e4632ce72a6c0c6ec9650987cf432608cc/src/mpfb/data)，由 Data Collection AB、Joel Palmius 和 Jonas Hauquier 发布，采用 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) 授权。这里只使用模型与形态数据，未引入 Blender 插件代码。

`tools/humanMesh.py` 截取头颈及眼球，统一瞳距与坐标，将四组脸型和眼睑、下颌的形变压缩到 `humanMesh.js`。运行时无外部下载。眼眉、唇色、胡茬和眼神光由 `humanSkin.js` 绘制，眨眼和开口由角色状态驱动，不含语音口型识别。冬装、帽子、发型与肢体仍使用项目内的程序建模及骨点动作。

## 可选的离线重建

安装 Python 3 和 NumPy，下载上方固定版本中的下列数据。在一个空目录中放入 `3dobjs/base.obj`，将下表的压缩文件解压到同一目录，文件名去掉 `.target.gz`。

| 来源目录 | 文件名去掉后缀后 |
| --- | --- |
| `targets/macrodetails/` | `asian-male-young`、`asian-male-old`、`asian-female-young`、`asian-female-old` |
| `targets/expression/units/asian/` | `eye-left-closure`、`eye-right-closure`、`mouth-open` |

在该目录执行 `python3 /仓库路径/songbei/tools/humanMesh.py` 会更新脚本所在项目中的 `humanMesh.js`。日常运行和打包无需此步骤。

## 手部和表情

近景手部也取自上面同一版本的 CC0 模型。每只手 1,676 个顶点、3,328 个三角形。离线工具使用每手 15 个指关节的蒙皮权重生成不同手势，运行时根据角色动作混合。瞄准和受击使用五组表情数据。访谈另加七组同版本的 CC0 形变，用来抬眉、睁眼、牵动嘴角和收唇。四种新增脸型在基础头部上局部调整颧骨、下颌、鼻梁与下巴。访谈使用游戏角色的网格和衣着，视线、眨眼和说话节奏由程序控制。

要重新生成 `actingMesh.js`，在上述目录补入下列数据，运行 `python3 /仓库路径/songbei/tools/acting.py`。

- 将 `rigs/standard/weights.default.json` 保存为 `weights.json`。
- 从 `targets/expression/units/asian/` 取出 `eye-left-slit`、`eye-right-slit`、`eyebrows-left-down`、`eyebrows-right-down`、`mouth-compression`、`mouth-depression`、`mouth-corner-puller`、`mouth-pursing`、`eyebrows-left-inner-up`、`eyebrows-right-inner-up`、`eye-left-opened-up`、`eye-right-opened-up`，解压并去掉 `.target.gz` 后缀。

运动曲线与上下车动画的来源见[真人动作资料](GAIT.md)。
