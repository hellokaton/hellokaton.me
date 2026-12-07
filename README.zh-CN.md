<div align="center">

# hellokaton.me

**Katon（`@hellokaton`）的个人主页**

[在线访问](https://hellokaton.me) · [English](./README.md) · [`/llms.txt`](https://hellokaton.me/llms.txt) · [`/zh.md`](https://hellokaton.me/zh.md)

</div>

---

## 简介

`hellokaton.me` 是我的个人主页 —— 基于静态优先架构打造，融合 **流光香槟（Champagne Obsidian）** 视觉系统、可交互 3D 硬件屏、真实 GitHub 贡献数据，以及面向大模型与编程 Agent 的 **Agent-Native** 原生文本镜像。

## 核心特性

- **流光香槟视觉系统**：`45°` 斜线建筑导轨边框、`Instrument Serif` 斜体主字点缀、`3px / 4px / 6px` 工业微倒角，完整支持深色 / 浅色模式切换（快捷键 `D`）。
- **可交互 PBR 3D 硬件屏**：异步分包加载的 Three.js 拉丝钛金属显示器，实时展示 `Artifox`、`Y2K Themes`、`China Ranking` 画面，支持拖拽惯性旋转与离屏自动暂停渲染。
- **Agent-Native 原生支持**：内置静态 [`/llms.txt`](https://hellokaton.me/llms.txt)、[`/llms-full.txt`](https://hellokaton.me/llms-full.txt)、[`/zh.md`](https://hellokaton.me/zh.md)、[`/en.md`](https://hellokaton.me/en.md) 端点，并支持人类视图 ↔ Agent Markdown 视图一键实时切换（快捷键 `M`）。
- **命令面板与克制微交互**：零延迟 `⌘K` 全站检索（作品、开源仓、快捷操作）；弹簧磁吸主按钮、3D 倾角高光卡片，以及 52 周 GitHub 热力图「高产爆发日」筛选。
- **中英双语与性能优先**：完整支持 `/zh` 与 `/en` 双语路由及访问语言自动分流，静态 HTML 首字节直出、Three.js 异步拆包与全量 WebP 图片优化。

## 技术栈

| 层级 | 技术选型 |
| --- | --- |
| 框架 | [Astro 7](https://astro.build)（`output: "static"`）+ [React 19](https://react.dev) Islands |
| 样式 | [Tailwind CSS v4](https://tailwindcss.com)（`@tailwindcss/vite`） |
| 3D 与动效 | [Three.js](https://threejs.org)（按需异步加载）· [Motion](https://motion.dev) |
| 命令面板 | [cmdk](https://cmdk.paco.me) · [Lucide Icons](https://lucide.dev) |
| 代码质量 | [TypeScript](https://www.typescriptlang.org) · [Biome](https://biomejs.dev) |
| 统计分析 | [Umami](https://umami.is)（隐私友好，按环境变量启用） |

## 目录结构

```text
├── public/
│   ├── favicons/                 # 站点图标
│   └── images/                   # WebP 优化后的视觉资源
└── src/
    ├── components/
    │   ├── worlds/world-atelier.tsx  # 个人主页主视图
    │   ├── three-studio.tsx          # 异步加载的 PBR 3D 硬件屏
    │   ├── github-heatmap.tsx        # 52 周交互式 GitHub 热力图
    │   ├── command-menu.tsx          # ⌘K 命令面板
    │   ├── agent-markdown-view.tsx   # 人类 / Agent Markdown 实时切换视图
    │   ├── site-chrome.tsx           # 统一顶栏与底栏
    │   ├── floating-dock.tsx         # 明暗 / 音效 / md / ⌘K 悬浮栏
    │   └── motion-primitives.tsx     # 倾角卡片、磁吸按钮、微触音效等交互原语
    ├── data/profile.ts           # 个人信息、作品与开源仓目录
    ├── layouts/BaseLayout.astro  # SEO、JSON-LD、字体与 Umami 统计
    ├── lib/
    │   ├── github.ts             # 构建期 GitHub 贡献数据抓取
    │   └── llms.ts               # /llms.txt 与 Markdown 镜像生成器
    └── pages/
        ├── index.astro           # 语言自动分流入口
        ├── zh/ & en/             # 中英双语主页与 /projects 路由
        └── llms*.txt.ts / *.md.ts # 静态 Agent-Native 端点
```

## 本地开发

```bash
# 1. 安装依赖
pnpm install

# 2. 启动本地开发服务器
pnpm dev

# 3. 代码检查与类型校验
pnpm lint
pnpm typecheck

# 4. 生产构建与本地预览
pnpm build
pnpm preview
```

### 环境变量（可选）

如需启用 Umami 统计，可参考 `.env.example` 配置：

```bash
PUBLIC_UMAMI_WEBSITE_ID=your_website_id
PUBLIC_UMAMI_HOST=https://umami.hellokaton.me
```

## 开源协议

[MIT](./LICENSE) © Katon（`@hellokaton`）

## 社区 & 友链

- [LINUX DO](https://linux.do) — 真诚、友善、团结、专业，共建你我引以为荣之社区。
