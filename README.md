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

- [基顺河之歌](https://joei4cm.github.io/DreamGame/kishon/) · [战役、经文和考证说明](./kishon/README.md)
- [松北往事](https://joei4cm.github.io/DreamGame/songbei/) · [角色、案件和操作说明](./songbei/README.md)
- [环球旅行家 · 飞行手札](https://joei4cm.github.io/DreamGame/voyage/) · [单人挑战、多人对战与计分说明](./voyage/README.md)
