# DreamGame

用 AI 辅助开发我们自己想玩的游戏。每款游戏在仓库根目录下拥有一个独立目录，可以是 2D 或 3D，也可以选用不同的引擎和工具。

## 目录示例

```text
DreamGame/
├── README.md
├── moon-garden/
│   ├── README.md
│   └── project.godot
└── sky-harbor/
    ├── README.md
    ├── SkyHarbor.uproject
    ├── Content/
    └── Art/
        └── airship.blend
```

示例中的游戏名仅用于展示目录结构。项目内部沿用所选引擎的惯例。Godot、Unreal Engine 等都可以用来开发游戏，Blender 等工具制作的模型和动画源文件也放在对应游戏的目录中。

## 开始一款游戏

1. 用一句话写下玩家要做什么，以及其中最好玩的部分。
2. 为游戏新建目录，在目录内的 `README.md` 写明玩法、工具版本、启动方式和操作按键。
3. 让 AI 协助做出能试玩的核心玩法，根据试玩反馈逐步调整。修改已有游戏时，先阅读该游戏的说明，改动尽量限定在对应目录内。

## 在线试玩

[进入游戏大厅](https://joei4cm.github.io/DreamGame/) · [勃艮第城堡](https://joei4cm.github.io/DreamGame/burgundy/) · [游戏说明](./burgundy/README.md)

## 发布新游戏

GitHub Pages 通过 [GitHub Actions](./.github/workflows/pages.yml) 自动发布。推送到 `main` 后会重新构建整站，全部成功后才部署。也可在 Actions 中手动运行 Deploy DreamGame。无需维护 `gh-pages` 分支。

1. 在仓库根目录创建独立游戏目录，使用小写英文字母、数字、短横线或下划线，首字符为字母或数字。`covers` 保留给大厅封面。
2. 参考 [burgundy/game.json](./burgundy/game.json) 在游戏目录添加 `game.json`。大厅自动读取清单，游戏地址为 `/DreamGame/<目录名>/`。未放清单的游戏不会上线。
3. 使用相对路径加载资源，另选唯一的浏览器存档键。将代码、清单、封面和需要的资源一起提交。

例如，将静态游戏的发布文件放在 `moon-garden/web/`，包含 `index.html`，在 `moon-garden/game.json` 填写：

```json
{
  "title": "月光花园",
  "subtitle": "Moon Garden",
  "description": "在月升前点亮花园。",
  "tags": ["解谜", "单人"],
  "instructions": ["点击花朵改变光线方向。", "点亮所有花朵即可通关。"],
  "cover": "cover.webp",
  "site": "web"
}
```

- `site` 指向专用网页导出目录或资源全部内嵌的单个 HTML 文件。只放可公开的资源。静态游戏需提交导出文件。
- 若需从源码构建，添加 `"npm": true` 并提交 `package.json` 和锁文件。构建器会在该目录依次执行 `npm ci`、`npm test --if-present` 和 `npm run build`，再发布 `site` 指向的结果。其他引擎可提供 Web 导出，或在工作流中补充相应构建步骤。
- `subtitle` 可选，封面建议使用横版 16:9 图片，主体靠右。描述和玩法写给玩家。

## 本地检查

使用 Node.js 24，在仓库根目录执行：

```sh
node lobby/build.mjs
python3 -m http.server 4173 --directory _site
```

打开 http://localhost:4173/ ，验证大厅入口、游戏资源、返回大厅与刷新读档。每次构建都会重建 `_site/`，不要在其中存放源文件。

## 新游戏试玩

- [天路历程](https://joei4cm.github.io/DreamGame/narrow-way/) · [班扬原著第一部 ARPG 操作与改编说明](./narrow-way/README.md)
- [基顺河之歌](https://joei4cm.github.io/DreamGame/kishon/) · [战役、经文和考证说明](./kishon/README.md)
- [松北往事](https://joei4cm.github.io/DreamGame/songbei/) · [角色、案件和操作说明](./songbei/README.md)
- [环球旅行家](https://joei4cm.github.io/DreamGame/voyage/) · [单人挑战、多人对战与进阶规则](./voyage/README.md)

## 语言和访问统计

大厅右上角切换中文、英文，搜索支持两种语言的标题和标签。游戏右侧地球图标切换中文、英语、日语、葡萄牙语和西班牙语。大厅和游戏各记住一次偏好，游戏未选择时沿用大厅偏好。直达链接可在查询参数中加 `?lang=en`、`?lang=ja`、`?lang=pt`、`?lang=es` 或 `?lang=zh`。语种标记只用于显示，游戏存档和联机规则使用原数据。

- 大厅英文介绍在 `lobby/english.json`。游戏各自维护 UTF-8 的 `*.tsv`，每行依次为中文、英语、日语、葡萄牙语、西班牙语，列间用一个制表符。优先提供完整句，数字模板用 `{0}`、`{1}`。在游戏构建末尾调用 `languages/build.mjs` 的 `localize()`，词典内嵌在 HTML 中。Canvas 绘制和测量使用 `languages/display.js`。文字切换不会重录音频，预先绘制的纹理可能需要重新进入场景。
- 仅在正式 Pages 站点请求 [CountAPI](https://countapi.mileshilliard.com/) 的公开计数接口。启用起按大厅页面加载次数累计访问量。各游戏和大厅的可见页面每 15 秒发一次无身份标记的活动信号，使用同源 Web Locks 和本地时间戳合并同浏览器标签页。连续两次信号的全局计数差估算在线浏览器数。首次采集显示省略号，接口异常显示横线。后台标签不计，独立浏览器会分开统计，网络延迟及客户端屏蔽可能影响结果。公开计数器可被外部修改，不适用于审计。
- 统计不发送游戏内容、房间、昵称、页面地址或持久身份标识，不携带 Cookie。第三方服务仍可接收到网络请求的 IP 地址。浏览器开启 Global Privacy Control 时跳过统计。发布构建对单独的 health 计数器做可用性检查，失败仅记录警告。
- 本地运行 `node --test languages/language.test.mjs lobby/stats.test.mjs` 检查词典、战役叙事和模拟的多浏览器统计。完整发布构建运行 `node lobby/build.mjs`。
