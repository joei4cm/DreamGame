# 松北往事 · 人物素材

近景头部与眼球取自 [MakeHuman 社区 MPFB2 的模型数据](https://github.com/makehumancommunity/mpfb2/tree/30c159e4632ce72a6c0c6ec9650987cf432608cc/src/mpfb/data)，由 Data Collection AB、Joel Palmius 和 Jonas Hauquier 发布，采用 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) 授权。这里只使用模型与形态数据，未引入 Blender 插件代码。

`tools/humanMesh.py` 截取头颈及眼球，统一瞳距与坐标，将四组脸型和眼睑、下颌的形变压缩到 `humanMesh.js`。运行时无外部下载。`humanSkin.js` 将角色面部颜色与扫描皮肤法线、眼球高光结合，在四组基础网格上生成八种角色脸型，眨眼和开口结合面捕时序、角色状态与预先标注的对白驱动。冬装、帽子、发型与肢体仍使用项目内的程序建模及骨点动作。

## 八张面部纹理

`cast.webp` 是用 OpenAI 图像生成制作的虚构成年角色正面参考图，1536 × 1024，四列两行。生成时使用均匀的正面光、自然表情和深色冬衣。此 WebP 即游戏的纹理源，不需要联网加载。顺序从上到下、从左到右为青年、年轻女性、中年人、瘦脸、圆脸、长者、心形脸和年长女性。

`portraitUV.js` 以像素记录八组瞳孔、鼻翼、唇缝和下巴坐标，在中性网格上计算每个顶点的采样位置。上、下眼皮分别取睫毛上、下的皮肤，眼球独立着色。转头及表情变化时坐标跟随三维网格。每个顶点沿用 `cells` 的三个分量，分别保存眼球标记和 UV。调整图集后要同步校准锚点，运行 `node --test portrait.test.js humanPose.test.js`，再从「人物近景」检查正脸、侧脸、眨眼和发际线。

`cast.js` 让剧情与近景共用角色编号。展示模式和案件对话的景深由 `portraitLens.js` 根据深度缓冲生成，退出特写后释放渲染目标。街头远景仍使用简化模型。镜头、姿态和换装以外的状态由原游戏逻辑管理。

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

## 三案访谈的头部扫描与表演

- 头部扫描和切线空间法线来自 [Lee Perry-Smith / Infinite-Realities](https://www.ir-ltd.net/infinite-3d-head-scan-released/)，按 [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) 署名使用。取 [Three.js 示例](https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf/LeePerrySmith) 的 `LeePerrySmith.glb` 与 `Infinite-Level_02_Tangent_SmoothUV.jpg`，将后者保存为游戏目录的 `skin.jpg`。同一来源的 `Map-COL.jpg` 原样保存为 `complexion.jpg`，许可随附在 [LeePerrySmith_License.txt](LeePerrySmith_License.txt)。投影时避开独立的眼球和口腔 UV，运行时与程序肤色及法线混合。在 GLB 所在目录用 Python 3、NumPy 和 SciPy 运行 `python3 /仓库路径/songbei/tools/scan.py` 生成 `skinScan.js`。把额头、颧骨、鼻唇和下巴的深度差及 UV 拟合到已有网格，眼睑和唇缝保留原有形变。角色仍共享这一层细节，正脸分别使用下文的八份纹理。
- [Face Cap](https://www.bannaflak.com/face-cap/) 作者提供给 Three.js 示例的[面捕片段](https://github.com/mrdoob/three.js/blob/777a4be00245694c971ff4307685795baec9263f/examples/models/gltf/facecap.glb)，来源见 [PR 22514](https://github.com/mrdoob/three.js/pull/22514)。Three.js 仓库的 [MIT 许可](https://github.com/mrdoob/three.js/blob/dev/LICENSE) 随打包脚本附带，示例未见独立素材许可声明。在游戏目录运行 `node tools/capture.mjs /素材路径/facecap.glb` 生成 `capture.json`。从同一段表演提取 24 条控制轨，覆盖双眼视线、左右眼睑差、眉毛、脸颊、鼻翼、下颌、嘴角牵拉、抿唇、卷唇、噘嘴等。不同角色错开使用这个片段，未分发原 GLB。
- 小乔、小孟、卢师傅、宋晓梅和小周使用 [Kokoro v1.1-zh](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh) 通用合成声线，模型许可为 Apache-2.0。东北口语写在 `voices.json`，发音偏普通话。要重新生成，在工作目录解压 [sherpa-onnx 语音包](https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-multi-lang-v1_1.tar.bz2)，保留 `kokoro-multi-lang-v1_1` 子目录。安装 Python 3、NumPy、ONNX Runtime 和 FFmpeg，运行 `python3 /仓库路径/songbei/tools/dub.py`。输出 `speech/*.mp3` 和 `speech.json`，客户端无需语音模型。
- `speech.js` 以实际音频时间定位音素，用每 600 个采样点的响度控制下颌和重音，按声韵切换闭唇、圆唇和张口。眉眼融合通用面捕和台词情绪，点头与注视由程序补间。重听会从第一帧开始。没有为每句台词分别录制真人表演。

### 松北站表演

站台和问话共用人物网格，雪夜站台用手绘程序背景、三维人物和正交镜头合成。转身、停步、举相机、问话时的前倾与手部动作由关节解算和关键姿势驱动。案件里的车厢、行李房、放映厅和票据使用程序绘制的道具。双手印翻票特写、推镜和近景切换跟随 MP3 播放进度。没有为这些片段新增真人动捕。

语音库现有 31 段，合计约 213 秒。`tools/dub.py` 在拼音素时处理轻声、儿化及“一宿”“寻思”等读音，逐句调整语速。声线来自同一套通用中文合成模型。文字有五种语言，配音为中文。低音弦乐脉冲、回头预警和取景提示由 `siren.js` 实时合成。

## 八种近景轮廓和说话形变

在上面准备好的 `base.obj` 和 `asian-male-young` 所在目录加上同一 MPFB2 版本的 33 个形变文件，解压并去掉 `.target.gz`。运行 `python3 /仓库路径/songbei/tools/portraits.py` 生成 `sculptData.js`。眉眼与嘴唇的形变复用现有顶点属性的第四个分量，以适应移动设备的 WebGL 属性数量限制。

| targets 下的目录 | 文件名 |
| --- | --- |
| head | head-square、head-oval、head-invertedtriangular |
| chin | chin-width-incr、chin-height-decr、chin-prominent-incr |
| nose | nose-point-up、nose-hump-incr、nose-width2-incr、nose-scale-depth-incr |
| mouth | mouth-upperlip-volume-incr、mouth-lowerlip-volume-incr、mouth-angles-up、mouth-scale-horiz-incr、mouth-cupidsbow-incr |
| eyes | eye-eyefold-up、eye-height2-incr、eye-bag-incr、eye-corner2-up，各取 l- 和 r- 前缀的两个文件 |
| cheek | cheek-bones-incr，取 l- 和 r- 前缀的两个文件 |
| expression/units/asian | mouth-parling、mouth-elevation、mouth-depression-retraction、mouth-eversion、nose-left-elevation、nose-right-elevation、eyebrows-left-extern-up、eyebrows-right-extern-up |


## 新安街的日常对白与衣料

- 头部沿用上面的 Lee Perry-Smith 扫描，在 36 个邻近采样点上估算光滑表面，提取局部高差。避开睫毛、眼球与唇缝，再将细节应用到不同头型。身体仍为分段建模和关节求解。Face Cap 片段补采左右眼睑闭合差和鼻翼收缩，推动眼周与颧部的不对称动作。
- 服装法线 `twill.png` 取自 [Khronos SheenCloth](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/SheenCloth)，原文件 `glTF/technicalFabricSmall_normal_256.png`，Microsoft，CC0。使用变形后的切线方向在衣袖、衣身和裤腿上表现细纹。
- `node tools/neighbours.mjs` 从人物和地址数据生成 `daily.json` 与 `calls.json`。在上文的 Kokoro 语音工作目录分别运行 `python3 /path/to/songbei/tools/dub.py --daily` 和 `python3 /path/to/songbei/tools/dub.py --calls`，生成单声道 MP3 和对应的 `dailyCues.json`、`callCues.json`。不带参数仍生成案件包。验证命令为 `node --test neighbours.test.js thread.test.js`。
- 每次打开对白先停止当前街头短句，切换话题时释放上一段音频。切到后台会暂停。口型使用实际播放位置，暂停时合嘴。门铃、餐具、纸页、修理声与地毯脚步使用本地 Web Audio 合成。

## 主角、街坊与进店后的近距离人物

夜班司机使用 [3d scan man 1](https://sketchfab.com/3d-models/3d-scan-man-1-ad42febfaeb64aa0992e804acc9e7ccd)，作者 [rusttm88](https://sketchfab.com/rusttm88)，许可 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。[原始署名](visitor-LICENSE.txt)随网页导出。输入文件取自[带许可证的 glTF 镜像](https://github.com/amBITionV2/Mentally_disturbed_Llamas-527C-AI-11/tree/a3f6ff6bf27570962c1cedc130be202345727fcd/3d_scan_man_1)。

- 用 meshoptimizer 1.3.0 和 ImageMagick 离线运行 `node tools/body.cjs /path/to/scene.gltf`，合并子网格、对齐地面、简化到 53,500 个三角面，保留较密的头部细节、量化坐标并压缩贴图。进入首次相关场景时加载一次。低速网络或加载失败时保留旧角色。呼吸、转向和下颌是局部程序形变。
- 在装有 NumPy 和 SciPy 的环境运行 `python3 tools/denim.py /path/to/scene.gltf > denim.js`。从扫描的裤腿提取环形截面，按人物自己的髋、膝、踝方向变形。主角和部分行人使用这些截面，沿用原人物的头部、外套和行走系统。
- 用 NumPy、SciPy 和 Pillow 运行 `python3 tools/bodyPanels.py /path/to/scene.gltf > bodyPanels.js`。基于上面同一份 rusttm88 扫描，按胸腰、臂、头部截面采样半径差及明暗，去掉大范围投影，用在三名主角与近处街坊的外套、衣袖及头发轮廓。面部使用前述独立脸型、肖像纹理及 Lee Perry-Smith 皮肤扫描。夜班司机使用含头部的整身简化网格，按 CMU 步态驱动脚掌、屈腿和摆臂。远景仍使用低细节模型。
- 行人按实际走过的路程推进脚步，相邻采样帧之间平滑过渡，脚掌支撑阶段的前后位移按距离插值。夜班司机通过高度和横向距离近似划分肢体，屈膝、脚掌接触和手臂遮挡仍不及单独绑定的骨骼。
- 店铺语音用上述本地合成工作流加 `--shop` 参数生成。输入是 `shopLines.json`，输出为逐句 MP3 和 `shopCues.json`。针对具体台词调整多音字、轻声、儿化和停顿。音频按句播放，表情根据当前播放位置读取对应帧。方言效果来自文本和发音编辑，未使用真人东北话录音。

## 三名主角与五名近景人物的独立体型

[署名、发布者、原作与对应文件版本](cast-LICENSE.txt) 随游戏分发。八项均按 CC BY 4.0 改编。下表前四项也用于直接绑定，其余四项用于身体轮廓和衣料采样，游戏里的姓名、职业、剧情和声音均为虚构。

| 角色 | 输入目录 | 全身素材 | 作者 |
| --- | --- | --- | --- |
| 民警 | 6cf55 | Eric Rigged 001 | Renderpeople |
| 出租车司机 | 9a27e | Dennis Posed 004 | Renderpeople |
| 机修工 | 37ef8 | Nathan Animated 003 | Renderpeople |
| 宋晓梅 | 6f3bc | Sophia Animated 003 | Renderpeople |
| 话务员小乔 | 2c752 | Woman Walking | Arion Digital |
| 小孟 | 9a6e9 | Athletic African man walking 223 | deep3dstudio |
| 卢师傅 | e842d | Human | Thunk3D scanner |
| 赵丹 | 8d279 | Fabienne & Percy 001 的成人部分 | Renderpeople |

小乔素材提供了几何、纹理和许可，未核实真人扫描工艺。其余七项采用扫描供应方的模型。原始姿态、服装、细分密度各不相同。卢师傅的输入有约 137 万顶点，无颜色贴图。赵丹使用成年人未被遮挡的部分，遮挡处保留冬装的基础裁片。

### 常服的骨骼绑定

从上述前四个目录以及 [夹克来源记录](cast-LICENSE.txt) 中的 e4462、b1b77 目录读取 scene.gltf、缓冲区与纹理。在本目录使用 NumPy、Pillow 运行 `python3 tools/fullRig.py SOURCE_ROOT`。运行时只发布 wardrobe 中的量化网格、漫反射贴图和夹克法线贴图。

- 民警使用 Eric 的躯干和四肢（9,042 面），宋晓梅使用 Sophia（7,302 面）。按剧情需要换用原游戏头部及手部。保留来源网格的纹理坐标与左右差异。
- 出租车司机使用 Dennis 的裤装和鞋（37,532 面），分开原静态站姿中贴在一起的鞋，重建髋部权重，搭配 Kristen Appleby 的 AGC Jacket Asset（9,891 面）。机修工使用 Nathan（7,272 面）搭配 zacharykozak 的 Leather Jacket（4,428 面）。两件夹克单独设定肩肘、袖口和染色。
- 每件衣装使用 11 根骨骼，每个顶点最多 4 个权重。用现有 [CMU 动捕](GAIT.md) 的步态和游戏内的关节目标驱动各段，重新定位落脚点和袖口。面部动捕另见下文。换风衣、倒地、资源未就绪或失败时回退到原服装，普通远景用简模。大幅度弯身和持械时仍可能穿插。
- 用 `node --test wardrobe.test.js` 检查导出索引、权重和关节位置，覆盖站立、行走、冲刺时裤腿及衣袖的局部拉伸。贴图、材质和场景遮挡仍需在游戏中检查。

### 备用服装与其他角色的可动网格

1. `tools/scanTailor.py` 读取原始 GLTF 顶点与明度。在每条肩肘腕和髋膝踝骨链的局部坐标中展开衣料，过滤落到其他肢体的点。按各自的采样位置做 Delaunay 三角化，补上被遮挡的区域，合拢接缝。调整领口、腰带、关节和袖口以容纳冬装。扫描表面的起伏与衣料明暗保留在 `scanData.js` 中。
2. 每人有独立的衣身、袖管、裤管和肘膝混合权重。同一角色的左右肢体复用自身裁片。手、鞋、帽子等配件仍在角色间复用。游戏用 `legSkin.js` 同步更新可见表面和投影。普通远景行人保留简化模型。
3. `tools/registerHeads.py` 将扫描表面转到眼线水平的局部坐标，用鼻尖、下巴和颧骨约束俯仰、偏转与尺度，输出每人一张 169 × 211 的米制面部深度场。`tools/scanFaces.mjs` 在 MPFB2 表情网格上重采样并限制位移，保留眼睑、眼球、唇缝、发根和颈部接缝。主要角色各 18,900 个三角面，近景平滑细分到 75,600 面。老年女性通用款保留 13,200 面。细分只改善轮廓，不增加原扫描的信息量。
4. `scanBinding.test.js` 从实际人物装配函数中读取头、发、衣和四肢，检查各自的来源、几何差异、关节权重和动捕轨迹。三位主角和五名案件人物在同一套运动逻辑上按自身比例绑定。

### 面部扫描与说话表演

| 角色 | 面部几何来源 | 输入 |
| --- | --- | --- |
| 民警 | Lee Perry-Smith，见上方 CC BY 3.0 署名 | lee.glb |
| 出租车司机 | Renderpeople 的 Dennis | 9a27e |
| 机修工 | FletchTech 的 Ryan | 0f89f |
| 宋晓梅 | Renderpeople 的 Sophia | 6f3bc |
| 小乔 | Thunk3D scanner 的 Human | e842d |
| 小孟 | deep3dstudio 的 Athletic African man walking 223 | 9a6e9 |
| 卢师傅 | tojek_vfx 的 Jon Tojek 头部摄影测量 | jon.glb |
| 赵丹 | Renderpeople 的 Fabienne 成人一侧脸颊，镜像补形，叠加在 Human 的基础表面 | 8d279 和 e842d |

除 Lee 外各项按 CC BY 4.0 署名，原题、作者及链接见 [cast-LICENSE.txt](cast-LICENSE.txt)。[Ryan 的输入目录](https://github.com/alokatechnologies/VitaWise/tree/d12ce24fad809ee769581312529fbc546a5272b9/public/assets/body-wise-3d/human/body-wise-male)及 [Jon 的 GLB](https://github.com/Gotcha26/DoF-simulator/blob/5c6828d8bdc144f16205794a7e842013fe6b874f/public/assets/models/portrait/portrait.glb) 需按表中名称存放。Lee 的 GLB 见上方 Three.js 来源。

部分输入来自全身素材，面部的采样密度和遮挡情况不同。最终面孔混合了各自的扫描起伏、虚构肖像和原角色的轮廓，后脑、头发、眼口活动区仍由游戏生成或绑定。远处路人使用简模。夜班司机保留独立全身扫描和闭合的唇面，跟随对白做下颌、眉弓和口周形变。

面捕共用一段 Face Cap 样本。对白由实际播放进度查找音频能量与口型标记，面捕调制下颌、唇宽和唇部前伸。停顿时归零，目光、眉毛和脸颊另行混合。没有逐人逐句同步录制演员表演。身体继续使用 [CMU 动捕](GAIT.md)。

### 离线重建

将对应版本的 scene.gltf、scene.bin 和纹理按各自相对路径放进表中的输入目录，在每个目录的 source 文件中记录下载目录 URL，在上一级的 licenses 中放入以对应目录名开头的原始许可文本。使用 Python 3、NumPy、SciPy 和 Pillow。头部重建还需 Node.js、项目依赖和可供 Node 解析的 `meshoptimizer@1.3.0`。正常构建直接打包已生成的数据，无需模型下载或 Python 环境。

```sh
python3 tools/castBodies.py /path/to/sources
python3 tools/scanTailor.py /path/to/sources
python3 tools/registerHeads.py /path/to/sources /tmp/registered
node tools/scanFaces.mjs /tmp/registered
node --test scanBinding.test.js portrait.test.js humanPose.test.js roomDesign.test.js
```

`castBodies.js` 只用于离线头形拟合，表内数组保持旧采样顺序，由 `contour` 单独映射。四肢动捕来源和重建见 [GAIT.md](GAIT.md)。

### 剧情对白

31 段剧情台词按人物和语气分句合成，给“师傅”“带子”“清楚”等词标注轻声，分机号用“幺”。长停顿按对话场合剪短，剪辑与口型都按同一组 600 采样点的帧执行。重建时按照上面的 Kokoro 配置先运行不带参数的 `tools/dub.py`，再运行 `python3 tools/dialogue.py`。重听与暂停读取音轨播放时间。口音来自合成语音的口语读法、变调和节奏调整，未采用真人配音或演员逐句面捕。

赵丹在居民档案中为 30 岁。她的独立面部网格按两位年轻女性的肖像分别校准眉眼和唇缝，在着色器中混合肤色，使用 Fabienne 的轮廓数据。帽下的短发在帽檐以上收拢，避免穿过针织物。

## 街头视距下的发顶、耳廓和冬衣

沿用各人物的独立体型和正面肖像，在三维表面上增加下列采样。原始三角面数和 4096 × 4096 贴图尺寸只描述来源。浏览器加载的是一张 1536 × 1536 的表面贴图和短发轮廓表，同一表面在转身、行走和对话中跟随模型。完整署名、许可和固定版本下载路径见 [cast-LICENSE.txt](cast-LICENSE.txt)。

| 来源，均为 CC BY 4.0 | 原始三角面 | 取样范围 |
| --- | ---: | --- |
| [Ryan full body scan · FletchTech](https://sketchfab.com/3d-models/ryan-full-body-scan-d0b560123d06492aa7bf9e5361642811) | 282,992 | 发顶的径向起伏以及侧发的纹理。夏装、袜子、身份特征未移植 |
| [Photogrammetry Headscan · tojek_vfx](https://sketchfab.com/3d-models/photogrammetry-headscan-jon-tojek-2022-90fead28cf694f85800a351ed26f4b03) | 43,788 | 以耳道为锚点，叠加耳廓、侧颊的明暗细节，避开眼、口与下颌动画 |
| [Checkered Jacket · Artyom Tarakanov](https://sketchfab.com/3d-models/agisoftclotheschallenge-checkered-jacket-796531a764284083803f6f8d6030d249) | 200,000 | 取前后衣片的深度梯度与局部明暗，保留各角色的服装配色 |

在本目录执行 `python3 tools/fieldScans.py /path/to/portrait.glb /path/to/ryan /path/to/jacket` 可离线重建 `combData.js` 与 `tailoring.webp`。依赖 NumPy、SciPy 和 Pillow。后两个目录分别放入对应的 scene.gltf、scene.bin 和 glTF 指定的纹理文件。脚本只读取上面固定版本中使用的网格格式。衣片深度随关节变化的部分另由 `legSkin.js` 控制，阴影和着色共用相同的弯曲计算。

街景在水平视距 5.6 米内切换到细分脸部，超过 6.25 米才退回基础精度。两档网格共用一套表情权重。当前策略按实例批次选择精度，附近有同一脸型的路人时，整批会一起提升精度。

### 近景胡茬和第三人称背面

- [Casual Grocery Run · restore50](https://sketchfab.com/3d-models/casual-grocery-run-b91ed1b0154744ddbdece2ed96c217c8) 的 glTF 元数据声明 CC BY 4.0。来源有 221,512 个三角面，未注明人物采集工艺。保留衣背褶皱、牛仔裤后袋和胡茬的局部信息。不同脸型使用不同的胡茬强度，唇缝和眼睛继续由原来的表情网格控制。
- 从 [Ryan · FletchTech](https://sketchfab.com/3d-models/ryan-full-body-scan-d0b560123d06492aa7bf9e5361642811) 的真人全身扫描重新提取后脑起伏与发丝纹理。低频起伏在生成短发网格时应用，长发、帽子和发髻保持原轮廓。衣装和短发的最大几何偏移均为 3.7 毫米。
- 以上两份素材按 [署名与固定版本](cast-LICENSE.txt) 放进同一目录下的 0f89f 和 ffc80 子目录。运行 `python3 -B tools/fibres.py /素材目录`，生成 `fibreData.js` 和 `wardrobe/fibres.webp`。运行时使用游戏原有骨架与身份设定，不加载两套全身源文件。用 `node --test carry.test.js wardrobe.test.js portrait.test.js` 检查形变。
