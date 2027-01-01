# 山野拾光 3D（wildtrail-camp）开发笔记与交接说明

本文档记录了从参考 X 上的 3D 开放世界宝可梦风格 Demo 到构建《山野拾光 3D · WildTrail Camp》的完整思路、技术拆解、验证修复与接入 `joei4cm/DreamGame` 的注意事项，方便对应仓库的 Agent 直接研究、评审和继续迭代。

## 1. 参考来源与核心思路

- 参考帖（`@ashen_one`）：展示了一个运行在浏览器本地 `localhost:5173`（Vite + WebGL/Three.js）的 3D 开放世界 Demo，核心亮点包括：
  - **可玩垂直切片**：先打通「营地 + 周边探索 + 跟随伙伴 + 交互闭环」，再分阶段（Phase 化）扩充世界与美术。
  - **清晰的开放世界 HUD 结构**：
    - 左上：当前区域名 + `OBJECTIVE` 目标提示。
    - 顶部中央：指南针方位条（随相机旋转实时计算地标相对角度与距离）。
    - 右上：昼夜时间/天气胶囊 + 实用图标按钮（静音、重置视角、手账、营包）。
    - 左侧中部：伙伴状态卡（头像、等级、饱食/活力/亲密/经验条）。
    - 底部中央：靠近可交互物时动态浮现的操作提示胶囊（`Space` 交互）。
    - 底部右下：高频快捷交互（抚摸、喂食、丢树枝）。
  - **原创化与合规**：参考其架构与 HUD 思路，所有角色、设定、命名与程序化资产均为原创露营探险主题。

## 2. 技术栈与文件结构

- **技术栈**：`Vite ^6.0.7` + `Three.js ^0.172.0` + 原生 CSS + 程序化 Web Audio（**零外部模型/贴图/音频依赖**，构建快、体积小）。
- **核心文件**：
  - `index.html`：HUD DOM 结构、标题界面（含 3 种伙伴选择与昵称输入）、内联 SVG favicon。
  - `src/style.css`：半透明磨砂玻璃户外风格 UI，兼容桌面与移动端（含触屏方向键）。
  - `src/data.js`：全部可调配置（`WORLD_HALF`、3 种宠物属性与加成、物品与食谱、5 大生态区域、3 处营地、5 处地标、天气、配饰等级）。
  - `src/world.js`：高度图地形生成（`getTerrainHeight`）、顶点着色（Biome 分区 + 沙地道路 + 岸边过渡）、水域判定（`isInWater`）、木桥与观水台栈道、花海装饰。
  - `src/models.js`：程序化低多边形 3D 模型——带背包与睡垫的探险家主角、3 种动物伙伴（赤耳狐/暖阳柴/云朵猫，含尾摇/四肢摆动与 Lv.2–4 可解锁 3D 配饰）、帐篷与动态篝火/三脚架煮锅、松树/橡树/白桦树、采集物与地标石柱。
  - `src/audio.js`：Web Audio 合成音效引擎（脚步声、采集提示、不同动物叫声、进食、烹饪和弦、发现地标、升级音效、水花声）。
  - `src/main.js`：Three.js 渲染管线（`PCFSoftShadowMap` + `ACESFilmicToneMapping`）、**45° 俯仰相机**（`CAM_PITCH = Math.PI / 4`，默认 `camYaw = Math.PI * 0.25`，支持 `Q/E` 或右键拖拽旋转与滚轮缩放）、基于相机朝向的移动、伙伴跟随/捡树枝/夜间营地打盹 AI、垂钓状态机、营地休整/烹饪/手账弹窗、`localStorage` 自动存档（键名 `wildtrail_3d_save_v1`）。
- **DreamGame 接入文件**：
  - `game.json`：已配置 `"npm": true`、`"site": "dist"`、`"cover": "cover.jpg"`。
  - `vite.config.js`：已配置 `base: './'`，保证发布到 `/DreamGame/wildtrail-camp/` 子路径时资源路径正确。
  - `cover.jpg`：16:9 横版低多边形 3D 露营封面（主体靠右）。
  - `README.md` / `.gitignore`：项目说明与忽略规则（排除 `node_modules/`、`dist/`）。

## 3. 实测验证与已修复问题

在本地 `http://localhost:5173` 通过真实浏览器（1280×712）加载、点击「出发露营」、按下 `P` 抚摸伙伴并截图审查后，已发现并修复两个问题：

1. **主营地后方地形被水面误淹没**
   - 原因：`getTerrainHeight` 中基础正弦波叠加后在主营地附近低至 `-0.65`，低于水平面 `-0.38`，导致帐篷后方与采集物出现误淹水。
   - 修复：将基础陆地高度抬高并在雕刻河道/湖泊前执行 `h = Math.max(0.22, h)`，确保只有设计好的河道与湖盆低于水面。
   - 复测：主营地周边地面干燥自然，无穿水现象。
2. **缺少 favicon 导致控制台 404/403 报错**
   - 修复：在 `index.html` 中加入内联 SVG data URI favicon（⛺）。
   - 复测：标题页与游戏内均 **0 console errors / 0 WebGL errors**。

此外已验证：
- `npm ci && npm run build` 成功（`dist/index.html` 使用 `./assets/...` 相对路径）。
- 抚摸伙伴（`P`）后正确触发 Toast、3D 空间投射头顶气泡、亲密度与经验增长及目标阶段推进。

## 4. 交给 DreamGame Repo Agent 的后续研究方向

1. **纳入大厅与 CI**：将 `wildtrail-camp/` 放入仓库根目录后，执行 `node lobby/build.mjs` 验证整站构建与 `/wildtrail-camp/` 入口；如需双语大厅信息，可在 `lobby/english.json` 补充 `"wildtrail-camp"` 条目，或按仓库 `languages/build.mjs` 接入五语 TSV 词典。
2. **构建体积优化**：Three.js 全量打包后单 JS 约 524 KB（gzip 137 KB），可按需启用 `manualChunks` 拆分 `three`。
3. **碰撞与细节打磨（Phase 2 候选）**：
   - 增加树木/岩石/帐篷的圆形碰撞体，避免主角穿过树干或帐篷。
   - 增加天空云朵、下雨粒子（当前 `WEATHERS` 已有天气切换但未接 3D 雨滴粒子）、地面草丛实例化（`InstancedMesh`）。
   - 支持同时携带多只伙伴、在营地自由摆放帐篷/灯笼/座椅家具。
   - 为主角与伙伴加入更细腻的交互动画（坐下喝热可可、靠近篝火取暖）。
