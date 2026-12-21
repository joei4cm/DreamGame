# 天路历程 · The Pilgrim’s Progress

本作改编自约翰·班扬 1678 年出版的第一部。扮演基督徒，从毁灭城的暮色走到天城的晨光。你需要辨认路标、做出选择、抵挡攻击，也要知道什么时候收剑、转回和接受同伴的帮助。单人离线存档，与同仓库的桌游《天路历程：好奇历险》各自独立。

## 实机画面

| 屈辱谷 · 剑刃轨迹 | 信德迎击 |
| --- | --- |
| ![越肩视角挥剑](screenshots/sword.jpg) | ![举盾迎击](screenshots/ward.jpg) |

| 基督徒与全副军装 | 磐石震击 |
| --- | --- |
| ![旋转查看当前装束](screenshots/regalia.jpg) | ![以行路杖打断攻势](screenshots/staff.jpg) |

| 旅途地图 | 忧郁沼的栈桥 | 钟声指向的旅人遗物 |
| --- | --- | --- |
| ![地区和自定路标](screenshots/map.jpg) | ![修好的东岸栈桥](screenshots/bridge.jpg) | ![打开遗物箱](screenshots/opened.jpg) |


| 从毁灭城出发 | 传道者 | 屈辱谷的亚玻伦 |
| --- | --- | --- |
| ![城门与街巷](screenshots/destruction.jpg) | ![传道者](screenshots/evangelist.jpg) | ![亚玻伦](screenshots/apollyon.jpg) |

| 善意打开窄门 | 屈辱谷举盾 |
| --- | --- |
| ![雨中的窄门](screenshots/wicket.jpg) | ![举盾反击](screenshots/parry.jpg) |

以上是本地 Chromium 运行游戏的截图，使用软件 WebGL。在线版见 [GitHub Pages](https://joei4cm.github.io/DreamGame/narrow-way/)。

## 启动

在 DreamGame 仓库的 narrow-way 目录，使用 Node.js 24、Three.js 0.180.0 和 esbuild 0.25.12。执行下列命令后访问 http://127.0.0.1:5194/ 。网页需要 WebGL 2，推荐开启硬件加速。语言脚本在打包时读取相邻的 languages 目录。不要直接打开源码 index.html。

```sh
npm ci
npm test
npm run build
python3 -m http.server 5194 --directory dist
```

在仓库根目录运行 `node lobby/build.mjs` 可检查大厅集成。静态页面用相对路径加载，运行时只请求本站资源。首次进入会分批加载高清材质，等待期间或加载失败时使用紧凑图集。

## 第一次出发

1. 默认以第一人称和实时战斗开始。沿画面顶端的金色指针靠近传道者，按 E 或点提示交谈。平路点击「引路」或按 F 会自动步行到当前目标，再按一次或手动移动可取消。在光圈考验中，F 只帮你转向，需要用 W 或摇杆自己走。每到一处落脚点自动保存。
2. WASD 行走，Shift 奔跑，拖动视野或用方向键转身，V 切换第一人称与越肩视角。桌面按 L 开启鼠标自由观察，Esc 释放指针，按 E 互动。触屏用左侧摇杆，右手划动空白处观察。点击左上任务打开旅途手记。
3. 每章藏一枚星印。按 M 打开手记可追踪，收集后获得面包。每两枚还能在「行囊 → 旅途成长」中选择坚忍、警醒或勇毅。这是独立于天城入门条件的可选探索。
4. J 或点按画面普攻，K 重击，Q 或鼠标右键格挡，空格闪避。H 优先使用面包，再用生命树叶。按 I 打开行囊，R 轮换武器。美宫之后才能用盾和剑，死荫幽谷中用万般祷告驱散幽影。
5. 用 T 或双箭头图标切换战斗方式。实时模式看倒计时，在攻击落下前格挡。最后 0.24 秒成功举盾可立即反击，下一击伤害变为 2.18 倍。持剑在每次命中后 1.08 秒内续招，两次普攻后接重击会加强最后一击。回合制自动面对敌人，攻击、防御、闪避或治疗后敌方行动。格挡后反击有伤害加成，震地须闪避。亚玻伦击落剑时先拾剑。战斗失败可以重试检查点。
6. Esc 打开菜单。一个自动存档和三个手动槽使用当前浏览器同源 localStorage，键为 `dreamgame.narrow-way.v1.0` 至 `.3`。完成目标、进入战斗、收集星印、正常退出时自动记录。新旅程会替换自动槽，手动槽保留。无痕模式、清除站点数据和浏览器权限会影响存档。无跨设备同步。
7. 游戏右侧的地球图标可以切换中、英、日、葡、西五种文字语言。音乐和环境音为器乐与合成音效，无旁白配音。

## 试试剑与盾

在标题页选「战斗演练」，可以直接进入亚玻伦、火口低语、深渊群影或网中残影的遭遇战。每场可选实时制或回合制，默认越肩视角。演练不读写旅程进度，退出后「继续旅程」仍回到原存档。

1. 选亚玻伦的实时制，按 V 看第一人称。等爪击倒数还剩约 0.2 秒时按 Q，看到精准格挡提示就按 J 反击。实时制的普攻、重击、技能分别在 0.17、0.36、0.39 秒时检查距离和朝向。起手期间无法换武器、重复出招或切换模式。
2. 按 I 打开行囊。点人物、遗物、武器名或补给名，左右拖动模型查看细节。武器右侧按钮用于装备。打开行囊时战斗暂停。
3. 勇气满三格后按 C 或点技能。每场初始满格，命中或成功防御通常补一格，精准格挡补两格。技能命中时扣三格。三种技能与勇气机制为游戏改编。

| 装备 | 技能 | 适用时机 |
| --- | --- | --- |
| 行路杖 | 磐石震击 | 打断蓄力并恢复全部体力。回合制让敌方跳过本次行动。 |
| 圣灵之剑 | 信德迎击 | 攻击后自动防护 1.15 秒。无法挡住震地，不能触发精准反击。 |
| 万般祷告 | 晨光祷告 | 远程驱散幽影，命中恢复 27 点生命。 |

## 离开主路

按 G 或点右上角「地图」。上方是一张从毁灭城到天城的横向全程图，红点是当前位置。点击编号查看该地的等高线和道路。下方分区图朝北，点图标或任意空地设置目的地，按 F 自动步行，靠近时按 E 使用。可以隐藏主线，想继续剧情时点「追踪主线」。山崖和建筑仍会阻挡行走，可以改选附近空地。

- 第一局可以先不找传道者。去手推车取两份木料，出城后向东走，到栈桥处修桥。进入忧郁沼考验后，沿修好的栈桥走到对岸也能通过考验。另一处木料在城外西边。
- 点燃营火需要一份木料。再按 E 可休息至黎明、用药草换生命树叶，或前往其他已点燃的营火。每区都有一个营地。到泉边饮水可以恢复生命，坐长椅会让时间向前推进。
- 在麦田收麦，用风车磨成面粉，再去面包炉烤三份面包。木料、药草、野果、麦穗用掉后不会因往返而重生。
- 每区敲钟可定位一件旅人遗物。开箱获得补给，并永久降低本局奔跑消耗。场景互动共 80 处，均可独立于剧情使用。自动存档会记录跨区、采集、建造和传送，旧档开始时没有采集材料。
- 这条可往返的山谷沿南北方向延伸约 1.69 公里，活动宽度约 108 米。主线仍按原著顺序推进，先走到后面的地区不会自动完成故事。修桥、寻物和制作是为探索设计的可选玩法。

## 途中可以尝试的事

- 听完传道者的话，回头面对他可再次按 E 回顾。易迁会跟到沼边再折返。忠信与盼望在不同章节成为同伴。人物随所在区域载入，推进剧情时可以留在原地。
- 在忧郁沼循石阶靠近帮助。窄门前两排红色区域交替预警，听见破空声就赶快跑出标记或闪避。叩门后跟随善意。解经者家要从墙边绕到背后看油如何浇入火里。艰难山沿中线走，让狮子的锁链限制它们。渡河时朝上游修正方向，别被水冲偏。
- 选择西奈山下的道德村、宽路或银矿会进入岔路。找到折返点，脱离风暴再回到主线。此处用有危险的返程来表现试探。岔路不会改变原著结局。
- 对阵亚玻伦时，火箭和扑击在出招前锁定位置。实时模式可以横移躲开。失剑后用 E 拾剑。过场期间开始移动可立刻接管跟随镜头。

## 路线与改编

依据 [Standard Ebooks 的英文第一部](https://github.com/standardebooks/john-bunyan_the-pilgrims-progress/blob/master/src/epub/text/part-1.xhtml) 节选、压缩对话并重述。12 章和 54 个主线节点由游戏划分，未包含第二部。谈话内容和经文意象均为改写。

| 章节 | 旅程 |
| --- | --- |
| I | 毁灭城、传道者、易迁、忧郁沼、帮助、世故智者与西奈山 |
| II | 善意开门、解经者和墙后的油 |
| III | 十字架卸下重担、光明使者、盖印书卷和熟睡的三人 |
| IV | 艰难山、折返找书卷、锁链上的狮子和美宫军械库 |
| V | 屈辱谷对抗亚玻伦、失剑与重拾、生命树叶 |
| VI | 死荫幽谷、万般祷告与忠信 |
| VII | 浮华市集的试探、忠信受审殉道、盼望同行 |
| VIII | 底马的银矿、生命河、越过篱垣与被掳 |
| IX | 在疑惑堡中祷告，用应许之钥依次打开三道门，立碑警戒 |
| X | 可喜山的牧者、清明山的望远镜与路引 |
| XI | 谄媚者的网、无神论者和迷魂地的交谈 |
| XII | 比拉地、与盼望渡过无桥之河、交出凭据进入天城 |

角色生命、体力、武器数值、技能点、符印锁、天气循环、暗影化身和反击时机是玩法设计。原著中的幽谷低语、深渊群影和谄媚的影响在游戏中具象化为可对抗的敌人。人类对话对象不作为攻击目标。星印与杀敌数不决定能否进入天城。

## 资源与实现

- 角色采用 [MakeHuman MPFB2](https://github.com/makehumancommunity/mpfb2/tree/30c159e4632ce72a6c0c6ec9650987cf432608cc/src/mpfb/data) 的 CC0 头颈和眼球拓扑。原始网格署名为 Data Collection AB、Joel Palmius、Jonas Hauquier。离线处理只保留头部，使用本项目制作的皮肤贴图，衣装、武器、肢体和动作另行建模与编排。
- 重新生成 head.bin 时，在空目录放好上述版本的 3dobjs/base.obj，将 targets/macrodetails/caucasian-male-young.target.gz 解压为 caucasian-male-young。用带 NumPy 的 Python 3 运行 `python /path/to/narrow-way/tools/head.py /path/to/narrow-way/head.bin`。常规构建不需要 Python。
- faces.webp、atlas.webp、grove.webp、sky.webp 为项目生成的面孔、九宫格材质、树木和天空纹理。近处为实时三维场景，树冠用交叉透明裁切面，远山用天空球。materials.js 合批采样材质，处理表面法线、粗糙度与湿度。cinema.js 使用场景深度做近景虚化、接触阴影和高光扩散。borough.js 负责街屋与门楼。tailor.js 处理人体关节与服装，avenger.js 负责亚玻伦的骨翼、鳞片与爪，fire.js 处理动态火烟。天气采用章节起始气象加速循环，并受剧情影响。
- trials.js 管理落脚点、岔路和水流。旧版 v1 存档仍可读取。若加载位置在新墙体内，角色移到附近空地。旧档处于新设考验中时从该段的首个落脚点开始。

## 配乐和材质

| 场景 | 试听 |
| --- | --- |
| 启程 | [重担](score/road.mp3) |
| 幽谷与疑惑堡 | [夜更](score/night.mp3) |
| 战斗 | [抵挡](score/battle.mp3) |
| 安歇 | [溪水](score/brook.mp3) |
| 比拉地与天城 | [晨光](score/light.mp3) |

五首曲子由项目编写与离线混音，使用 [Versilian Studios Chamber Orchestra 2 CE](https://github.com/sgossner/VSCO-2-CE/tree/440300901dfe9275fd84e0b7763af1f8443ae62e) 的 CC0 乐器采样。录音 Sam Gossner 与 Simon Dalzell，剪辑 Elan Hickler。按 tools/samples.json 的路径从该版本取出 WAV，用键名平铺到同一个目录，安装 NumPy、SciPy 与 FFmpeg，运行 `python tools/orchestra.py /path/to/wavs` 重新混音。常规构建直接复制 score 下的 MP3。

surfaces 下按编号保存 [Poly Haven](https://polyhaven.com/license) CC0 材质的 WebP 转换版。通过 [zuujis-cc0](https://github.com/zuujis-cc0) 的镜像获取。颜色图将基础色乘以环境遮蔽，-n 文件的红绿通道保存 OpenGL 法线的 XY 分量，蓝通道保存粗糙度。桌面每层 1024 × 1024，粗指针设备或浏览器报告内存不超过 4 GB 时按 512 × 512 上传。

- 00 [medieval_blocks_02](https://polyhaven.com/a/medieval_blocks_02)
- 01 [medieval_wood](https://polyhaven.com/a/medieval_wood)
- 02 [red_slate_roof_tiles_01](https://polyhaven.com/a/red_slate_roof_tiles_01)
- 03 [cobblestone_05](https://polyhaven.com/a/cobblestone_05)
- 04 [grass_ground](https://polyhaven.com/a/grass_ground)
- 05 [forest_floor](https://polyhaven.com/a/forest_floor)
- 06 [rough_linen](https://polyhaven.com/a/rough_linen)
- 07 [rock_wall_03](https://polyhaven.com/a/rock_wall_03)
- 08 [brown_leather](https://polyhaven.com/a/brown_leather)
- 09 [poly_wool_herringbone](https://polyhaven.com/a/poly_wool_herringbone)
- 10 [old_stone_wall_02](https://polyhaven.com/a/old_stone_wall_02)
- 11 [mossy_cobblestone](https://polyhaven.com/a/mossy_cobblestone)

## 制作与测试

- story.js、journey.js、routing.js 分管剧情、战斗存档和导航。地形、植被、建筑、角色、动作由 land.js、forms.js、actors.js 和 scene.js 实时生成。world.js 管理世界坐标、互动与资源。landmarks.js 创建场景物件，atlas.js 从地形采样地图。渲染器保留当前及临近地形，移动端或软件渲染时只保留一个相邻区。天气随行进时间变化。软件渲染时限制像素总量、树木和草地密度并关闭实时阴影。
- sound.js 使用 Web Audio 混合五首器乐曲，随章节和战斗切换，交谈时降低伴奏音量。脚步、风雨、战斗和叩门采用合成音效。标题图 dawn.webp 为本项目生成的原创美术。标题使用 [马善政毛笔楷书](https://github.com/googlefonts/mashanzheng) 的四字子集，来自 @fontsource/ma-shan-zheng 5.3.2，SIL OFL 1.1 许可随包保留。Three.js 的 MIT 许可在打包文件头。
- combat.test.js 验证出手时机、起手存档恢复、技能与格挡的判定、动作曲线和四场演练。回归检查时，先保存旅程，再从标题进入演练，完成后确认自动档没有变化。
- 测试覆盖窄门门扇开合、箭雨区域判定、亚玻伦吐火位置、连击和精准反击、双模式逐章通关、计时与模式切换、失剑、格挡与闪避、门禁、自动导航、星印成长、坏档和五语主线。复测时先从空档开始，完成一次对话，在菜单手动保存，重载后验证位置、视角与任务。分别用两种模式挑战亚玻伦，检查死亡后重试。用手机竖屏检查摇杆、交互、背包和存档按钮。
- 本作是单人独立游戏，采用关节动画、六套面孔和程序生成的服装变体。speech.js 按显示文字和标点控制张口、圆唇、展唇和停顿。没有语音同步或真人动捕。市民只在街巷活动，建筑以内外景叙事为主，不能逐户进入。战斗采用半自动瞄准，场景以可探索的道路为中心。天城以入城观景收尾，无法在城内继续自由漫游。
