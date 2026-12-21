# 天路历程 · The Pilgrim’s Progress

本作改编自约翰·班扬 1678 年出版的第一部。扮演基督徒，从毁灭城的暮色走到天城的晨光。你需要辨认路标、做出选择、抵挡攻击，也要知道什么时候收剑、转回和接受同伴的帮助。单人离线存档，与同仓库的桌游《天路历程：好奇历险》各自独立。

## 市集、葡萄园与同行者

- 在将亡城的染布市或浮华织市走近布摊，按 E 或点互动键。可以拖动人物查看披风，试穿五种染色或恢复原色。只有确认染制才保存，旧存档默认使用原色。
- 在果园藤架、河岸葡萄园、王的葡萄架下各可采摘一次葡萄，恢复 18 点生命并补满体力。采摘后果实从藤架上消失。转动的井架、放下与升起的水桶和低头吃草的羊可在沿途看到。染色、采摘是可选的生活细节，不改变原著的旅程顺序。
- 说话人会在疑问句抬眉，在重读音节配合肢体动作。对方的回应与镜头切换跟随录音中的停顿。战斗结束时亚玻伦振翅逃走，追来的影子在光里消散。演练的结算界面允许直接再战。

## 实机画面

| 染布摊 · 试穿靛青 | 将亡城 · 染色后的披风 |
| --- | --- |
| ![可旋转的披风试穿界面](screenshots/dyer.jpg) | ![返回街巷](screenshots/bluehood.jpg) |


| 传道者 · 普通话对白 | 亚玻伦 · 剑击 |
| --- | --- |
| ![传道者在城门前说话](screenshots/preach.jpg) | ![击中鳞甲的火花](screenshots/clanghit.jpg) |

| 将亡城 · 旧井广场 | 将亡城 · 染布市 |
| --- | --- |
| ![井绳和木桶](screenshots/oldwell.jpg) | ![巷子里的布摊](screenshots/dyers.jpg) |

| 毁灭城 · 传道者 | 基督徒 · 倾听 |
| --- | --- |
| ![传道者的劝诫](screenshots/counsel.jpg) | ![反打里的基督徒](screenshots/listener.jpg) |

| 亚玻伦 · 风暴中的裂甲爪 | 死荫幽谷 · 三重裂隙 |
| --- | --- |
| ![振翼蓄力](screenshots/tempest.jpg) | ![群影施法](screenshots/rifts.jpg) |

| 屈辱谷 · 面对控告 | 浮华市集 · 核对证词 |
| --- | --- |
| ![亚玻伦追问失卷之事](screenshots/accuse.jpg) | ![核对嫉妒、迷信、献媚的证词](screenshots/evidence.jpg) |

| 塑造面容 | 城门前环视 |
| --- | --- |
| ![预览下颌、鼻翼等调整](screenshots/face.jpg) | ![第三人称正面](screenshots/orbit.jpg) |

| 忧郁沼 · 暮光 | 营火 · 炊具 |
| --- | --- |
| ![浅滩与倒影](screenshots/pond.jpg) | ![行旅营地](screenshots/litcamp.jpg) |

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
7. 游戏右侧的地球图标可以切换中、英、日、葡、西五种文字语言。器乐、立体声外景录音和打击拟音在本地混合。主线、路旁人物、见闻回忆与开场独白合计 109 段合成配音，约 11 分 23 秒。五种字幕共用普通话音轨。点「重听」从头播放，点继续或选择回答可跳过。

## 路旁见闻

| 见闻手记 | 解经者的客厅 |
| --- | --- |
| ![选择线索并追踪](screenshots/bookcourt.jpg) | ![使女倒水压下扬尘](screenshots/pouring.jpg) |

与传道者交谈后按 **N**，触屏点书本形的「路旁见闻」。从篇目里选人或线索，跟随引路抵达后按 **E** 或点交互提示。下一处还没开放时，选「继续前行」回到金色主线路标。已经走过的章节可以折返，曾经的相遇会标为「往事」。每次记录都自动存档，旧档从空白见闻开始，演练不记入旅程。

| 篇目 | 在哪里做什么 |
| --- | --- |
| 两行脚印 | 在毁灭城与固执争辩，听过易迁的应答后，在忧郁沼边辨认两行足迹。 |
| 扬尘的屋子 | 在解经者处请扫屋人动手，再请使女洒水，观察扬起的尘土。 |
| 墙外来客 | 十字架后问形式和假善，为何他们认为翻墙与从窄门进入无异。 |
| 山顶的逃客 | 听疑惧说完狮子的事，察看锁链。走廊两侧会显出链痕。 |
| 舌头与脚步 | 与忠信一同追问健谈，家人和邻舍是否能见证他谈论的恩典。 |
| 三份证词 | 在浮华市集任选顺序询问三位证人，找出讨好恨善法官的那一位。可展开记录重读。忠信的结局依原著保留。 |
| 顺风的信仰 | 在银矿前问私图遇到逆风怎么办，离开矿坑后与盼望辨认盐柱。 |
| 石墙那一边 | 在疑惑堡隔窗听见绝望巨人之妻的谋划，察看庭院白骨。完成后开锁失误保留已亮印记。 |
| 警戒山的眺望 | 听牧人经验和诚实指路。记住谄媚者会让网中残影开局露出破绽，选择守望则自动挡下它的第一击。 |
| 近路来的少年 | 在迷魂地前后两次和无知交谈，终章会补上虚望的渡船与城门前的尾声。 |

每篇首次完成恢复 20 点生命和全部体力。见闻进度与进入天城的凭据无关。亚玻伦的控告来自第一部屈辱谷一段。选择「承认过犯，举盾迎战」后先防火箭，倒地夺回圣剑会补满专注并开启一次反击。对话分支、勘察、问答、技能与开锁优待是游戏改编。

## 面容和步态

按 I 打开行囊，选「塑造面容」。在六幅基底之间切换，拖动调节下颌、鼻翼、眼睛、眉骨与肤色，拖动头像可看侧面。确认后写入当前旅程，关闭或取消不会应用草稿。V 切换第三人称，按 O 或点「环视」从正面查看，左右拖动绕行，再按一次回到越肩镜头。战斗时会自动退出环视。

按住 C 配合 WASD 可慢走。摇杆小幅推移也能慢走。走跑混合、步频和脚步声跟随实际位移。受伤、交谈、眨眼、举盾、握杖和挥剑分别处理。举盾和持械时优先保持手掌与道具的接触。剑长约 1.1 米，行路杖约 1.76 米，盾宽约 0.66 米。

在毁灭城与传道者交谈，先停留约 7 秒。横屏开阔处从越肩双人镜头推进到面部，再切回基督徒倾听的反应。竖屏直接看近景。可随时继续。面部使用眼神、眉弓、颊部、唇角和下唇形变，配合短句停顿和听者的点头。

毁灭城和浮华市集有 16 名街巷居民。他们错时出门、招手、交谈和劳作，靠近时会停步转头。夜雾、雨幕和风暴会改变路线，审判期间附近居民会围观。按旅程时间计算目标位置，读档时重新走向当前目标。任务角色保留剧情站位，便于回访。

## 城里的炉火和野外营地

1. 按 G 点选地点，再按 F 引路，到达后按 E。毁灭城起点附近有木料、露矿、面包炉。每块露矿可采一次，得三份铁料和一枚原石。行囊里的「行旅工坊」也可查看配方和选择附近的目标。
2. 在面包炉旁直接进入工坊。野外先用一份木料点燃营火，再按 E。麦穗可煮麦粥，食用恢复 45 生命并补满体力。要制作面包仍需先去磨坊加工。
3. 一份木料和一份铁料加固行路杖，杖击基础伤害增加 5。两份铁料制作护臂，每次受击减伤 3。两件做好后自动生效，可在行囊里查看。
4. 切磨原石后，在行路杖和护臂之间选择一处镶嵌。杖击再加 3，或额外减伤 2。卸下可收回宝石，换到另一件装备上。材料、装备、镶嵌位置和面容随存档保留。

制作属于游戏增加的可选旅途活动。班扬笔下的救赎、卸下重担、领取全副军装和出示书卷仍由故事决定，工坊不能打造圣灵之剑、信德之盾或入城凭证。

## 试试剑与盾

在标题页选「战斗演练」，可以直接进入亚玻伦、火口低语、深渊群影或网中残影的遭遇战。每场可选实时制或回合制，默认越肩视角。演练不读写旅程进度，退出后「继续旅程」仍回到原存档。

1. 选亚玻伦的实时制，按 V 看第一人称。等爪击倒数还剩约 0.2 秒时按 Q，看到精准格挡提示就按 J 反击。实时制的普攻、重击、技能分别在 0.17、0.36、0.39 秒时检查距离和朝向。起手期间无法换武器、重复出招或切换模式。
2. 按 I 打开行囊。点人物、遗物、武器名或补给名，左右拖动模型查看细节。武器右侧按钮用于装备。打开行囊时战斗暂停。
3. 勇气满三格后按 C 或点技能。每场初始满格，命中或成功防御通常补一格，精准格挡补两格。技能命中时扣三格。三种技能与勇气机制为游戏改编。

实时制下，准星两侧的弧线向内收拢，表示敌人即将出手。地面预警贴合地势。远程攻击在出手前约 0.79 秒锁定落点，随后可以走开。回合制没有倒数，可先看招式再选择动作。以下战斗招式为玩法改编。

| 对手 | 辨认蓄力 | 应对 |
| --- | --- | --- |
| 亚玻伦 | 翼风和低吼，利爪后拉 | 举盾接爪，震地时闪避。拾剑后火箭分三路 |
| 火口低语 | 三段左右交替的气声 | 被击中损失勇气，以祷告重击驱散低语 |
| 深渊群影 | 双臂抬升，三道低频脉冲 | 走出紫圈或闪避。命中吸取 16 体力，敌人恢复最多 8 生命 |
| 网中残影 | 手臂交织，四声上行拨弦 | 受缚后移速降至 58%，重击或技能可脱网反击 |

| 装备 | 技能 | 适用时机 |
| --- | --- | --- |
| 行路杖 | 磐石震击 | 打断蓄力并恢复全部体力。回合制让敌方跳过本次行动。 |
| 圣灵之剑 | 信德迎击 | 攻击后自动防护 1.15 秒。无法挡住震地，不能触发精准反击。 |
| 万般祷告 | 晨光祷告 | 远程驱散幽影，命中恢复 27 点生命。 |

## 离开主路

起点身后的老街也能探索。按 G，选「将亡城 · 旧井广场」自动走进巷子，按 E 饮水可恢复 30 生命和全部体力。再从地图前往染布市，或按 F 折返城门。将亡城和毁灭城指同一座城。

沿途的 12 个地区共设置 14 处地标。旧井、染坊、瞭望塔、石堆等是为场景设计的环境细节。地图在走过的地方显露地形和附近的物资。主线和可接的见闻始终可见。靠近地标会在列表打勾并自动保存。读取没有探索记录的老存档会从当前落脚点开始绘图。

按 G 或点右上角「地图」。上方是一张从毁灭城到天城的横向全程图，红点是当前位置。点击编号查看该地的等高线和道路。下方分区图朝北，点图标或任意空地设置目的地，按 F 自动步行，靠近时按 E 使用。可以隐藏主线，想继续剧情时点「追踪主线」。山崖和建筑仍会阻挡行走，可以改选附近空地。

- 第一局可以先不找传道者。去手推车取两份木料，出城后向东走，到栈桥处修桥。进入忧郁沼考验后，沿修好的栈桥走到对岸也能通过考验。另一处木料在城外西边。
- 点燃营火需要一份木料。再按 E 可休息至黎明、用药草换生命树叶，或前往其他已点燃的营火。每区都有一个营地。到泉边饮水可以恢复生命，坐长椅会让时间向前推进。
- 在麦田收麦，用风车磨成面粉，再去面包炉烤三份面包。木料、药草、野果、麦穗用掉后不会因往返而重生。
- 每区敲钟可定位一件旅人遗物。开箱获得补给，并永久降低本局奔跑消耗。场景互动共 99 处，均可独立于剧情使用。自动存档会记录跨区、采集、建造和传送，旧档开始时没有采集材料。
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

### 对白、面部和动作

- 30 个角色各自配置音色、音高、语速和情绪。传道者语速较缓，浮华商人语速偏快，亚玻伦和绝望巨人用低音与延迟。采用 [Kokoro v1.1-zh](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh) 的通用合成声线，模型按 Apache-2.0 发布。仓库只提供合成音频、时序和生成代码。客户端按需载入 MP3，无需在设备上运行模型。
- 重新生成时，在独立工作目录解压 [sherpa-onnx 的多语模型](https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-multi-lang-v1_1.tar.bz2)，保留 kokoro-multi-lang-v1_1 目录。需要 Node 24、Python 3、NumPy、ONNX Runtime 和 FFmpeg。将环境变量 GAME 设为本游戏目录的绝对路径，依次执行 `python3 "$GAME/tools/voice.py" "$GAME" 0 1` 和 `python3 "$GAME/tools/assemble.py" "$GAME"`。更换声线时使用干净的工作目录以免复用旧时序。角色分配见 tools/lines.mjs。
- dialogue.js 以 Web Audio 播放时钟定位模型导出的音素时长，用每 600 个采样点的响度控制下颌、圆唇、展唇、闭唇、眉眼与手势。游戏可在静音下继续，音频加载失败时用文本节奏。近战按伤害调整命中停顿、镜头冲量与敌人后仰。系统开启减少动态效果后会停用新加的镜头震动。
- [Lee Perry-Smith / Infinite-Realities](https://www.ir-ltd.net/infinite-3d-head-scan-released/) 的头部扫描按 [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) 署名使用。取 [Three.js 示例](https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf/LeePerrySmith) 的 LeePerrySmith.glb 和 Infinite-Level_02_Tangent_SmoothUV.jpg。后者保存为 surfaces/skin.jpg，在模型目录用 NumPy、SciPy 和 `python3 "$GAME/tools/scan.py" "$GAME"` 生成 relief.bin，将局部深度和法线坐标拟合到已有头模，避开眼睑和唇缝。
- [BannaFlak 提供的 Face Cap 动画](https://github.com/mrdoob/three.js/pull/22514) 来自 Three.js 示例，仓库 MIT 许可随打包脚本附带。从[对应版本的 facecap.glb](https://github.com/mrdoob/three.js/blob/777a4be00245694c971ff4307685795baec9263f/examples/models/gltf/facecap.glb) 提取 6 条曲线的短片段，做淡入淡出和重定向。在素材所在目录运行 `node "$GAME/tools/facial.mjs" "$GAME/brows.json"`。角色的眨眼、皱眉和面颊运动复用这些片段，逐句节奏由合成语音驱动。

### 角色与场景

- 角色采用 [MakeHuman MPFB2](https://github.com/makehumancommunity/mpfb2/tree/30c159e4632ce72a6c0c6ec9650987cf432608cc/src/mpfb/data) 的 CC0 头颈、眼球、手部拓扑及面部形变数据。原始网格署名为 Data Collection AB、Joel Palmius、Jonas Hauquier。使用本项目制作的皮肤贴图。衣装、武器、身体与握持手另行建模。表情由网格形变和对白节奏驱动，没有采集真人面部。
- 重新生成 head.bin 时，在空目录放好上述版本的 3dobjs/base.obj，将 targets/macrodetails/caucasian-male-young.target.gz 解压为 caucasian-male-young。用带 NumPy 的 Python 3 运行 `python /path/to/narrow-way/tools/head.py /path/to/narrow-way/head.bin`。常规构建不需要 Python。
- 在同一输入目录运行 `tools/hand.py` 和 `tools/features.py`，参数分别为输出的 hand.bin、features.bin 路径。后者读取 forge/ 下去掉 .target 后缀的 .gz 文件。取自同版 MPFB2 的 targets/chin、nose、eyes、eyebrows、mouth、cheek 、asym 和 expression/units/caucasian，文件基名见脚本中的列表。
- [CMU Graphics Lab Motion Capture Database](http://mocap.cs.cmu.edu/) 的步行 02_01、跑步 02_03、剑术 02_07、02_08、02_09，对谈手势 18_08、招手 13_27、敲击 62_07、拳击架势 13_17，使用 Bruce Hahne（cgspeed）转换的 [BVH 数据与使用说明](https://github.com/una-dinosauria/cmu-mocap/tree/09a07f54f3bbb58797325f009282d0b2048a2871)。原数据库和转换者允许在项目中使用。把 data/002、013、018 和 062 中这九份 .bvh 放在同一个目录，在该目录用装有 NumPy 和 SciPy 的 Python 运行 `python /path/to/tools/retarget.py /path/to/capture.json`。只随包分发提取出的关节曲线。performance.js 逐人混合动作，战斗命中时点由 motion.js 控制。
- The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.
- faces.webp、atlas.webp、grove.webp、sky.webp 为项目生成的面孔、九宫格材质、树木和天空纹理。近处为实时三维场景，树冠用交叉透明裁切面，远山用天空球。materials.js 合批采样材质，处理表面法线、粗糙度与湿度。cinema.js 使用场景深度做近景虚化、接触阴影和高光扩散。borough.js 负责街屋与门楼。tailor.js 处理人体关节与服装，avenger.js 负责亚玻伦的骨翼、鳞片与爪，fire.js 处理动态火烟。天气采用章节起始气象加速循环，并受剧情影响。
- trials.js 管理落脚点、岔路和水流。旧版 v1 存档仍可读取。若加载位置在新墙体内，角色移到附近空地。旧档处于新设考验中时从该段的首个落脚点开始。

## 配乐和材质

- 短音效选自 Kenney 的 [Impact Sounds](https://github.com/Boyquotes/kenney-impact-sounds-for-godot/tree/999dd1684873f8b020a3aa5b26e713da21688924) 和 [RPG Audio](https://github.com/Boyquotes/kenney-rpg-audio-for-godot/tree/22eb79bb843bbcadcaa6ed119353a33265ffad11)，CC0 1.0。按草地、石地和木桥选脚步，刀刃、金属、盾牌、布料与低频冲击分层。43 个片段合并到 score/foley.mp3，索引见 foley.json。
- 六路环境音取自 [omarchy-ambient 的 CC0 录音集及出处](https://github.com/funcoder/omarchy-ambient/blob/2686c861bff26bc7da55dd8e4e858f6d66d39a41/CREDITS.md)。Freesound 原作者为 richwise [瓦顶雨声](https://freesound.org/s/466241/)、Sheyvan [雷雨](https://freesound.org/s/369547/)、felix.blume [风](https://freesound.org/s/711106/)、[林鸟](https://freesound.org/s/414098/)、[夜虫](https://freesound.org/s/476672/) 和 IceVFX [流水](https://freesound.org/s/722875/)。
- 若需重新裁切、归一化和交叉淡化，准备 Python 3、NumPy 和 FFmpeg。在含上述 Kenney OGG 文件及 wind、birds、crickets、rain、stream、storm 六个同名 .ogg 文件的目录运行 `python /path/to/narrow-way/tools/foley.py /path/to/narrow-way`。普通构建可直接用仓库内的 MP3。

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
- sound.js 使用 Web Audio 混合五首器乐曲，随章节和战斗切换，交谈时降低伴奏音量。soundscape.js 按天气、水岸距离、室内外和敌人方位调整音量、声像与混响，保留合成层。标题图 dawn.webp 为本项目生成的原创美术。标题使用 [马善政毛笔楷书](https://github.com/googlefonts/mashanzheng) 的四字子集，来自 @fontsource/ma-shan-zheng 5.3.2，SIL OFL 1.1 许可随包保留。Three.js 的 MIT 许可在打包文件头。
- tales.js 记录原著片段、触发条件和选择，dramatis.js 负责可交互角色、服饰、道具与镜头。存档以角色或物件的稳定键保存选择。添加地点时只在末尾追加，避免改变旧存档地图标记。tales.test.js 检查见闻顺序、五语文本、跨章回访、存档迁移和战斗影响。
- combat.test.js 验证出手时机、起手存档恢复、技能与格挡的判定、动作曲线和四场演练。回归检查时，先保存旅程，再从标题进入演练，完成后确认自动档没有变化。
- 测试覆盖窄门门扇开合、箭雨区域判定、亚玻伦吐火位置、连击和精准反击、双模式逐章通关、计时与模式切换、失剑、格挡与闪避、门禁、自动导航、星印成长、坏档和五语主线。复测时先从空档开始，完成一次对话，在菜单手动保存，重载后验证位置、视角与任务。分别用两种模式挑战亚玻伦，检查死亡后重试。用手机竖屏检查摇杆、交互、背包和存档按钮。
- 本作是单人独立游戏，采用关节动画、六套面孔和程序生成的服装变体。使用真人头部扫描的局部细节，身体动作混合 CMU 动捕与程序动画。没有为每个角色重新扫描全身或逐句拍摄真人表演，中文配音可能有多音字和语气偏差。市民只在街巷活动，建筑以内外景叙事为主，不能逐户进入。战斗采用半自动瞄准，场景以可探索的道路为中心。天城以入城观景收尾，无法在城内继续自由漫游。
