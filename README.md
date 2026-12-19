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

[勃艮第城堡 · 3D 庄园](https://joei4cm.github.io/DreamGame/) 支持一名玩家对战 1–3 名 AI 领主。[查看游戏说明和源码](./burgundy/README.md)。

GitHub Pages 从 `gh-pages` 分支根目录发布。更新游戏时，在 `burgundy` 目录运行 `npm ci`、`npm test` 和 `npm run build`，将生成的 `dist/burgundy.html` 作为该分支的 `index.html` 发布。仅更新 `main` 分支不会改变线上版本。
