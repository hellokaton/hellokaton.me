export type ProjectCategory =
  | "ai-product"
  | "agent-mcp"
  | "dev-tool"
  | "content-site"
  | "oss";

export interface LocalizedText {
  zh: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  title: string | LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  category: ProjectCategory;
  year: string;
  metric: string;
  featured: boolean;
  image?: string;
  video?: string;
  visualType?: "artifox" | "mcp" | "cli" | "blade";
  liveUrl?: string;
  repoUrl?: string;
  stack: string[];
}

export function localizeTitle(
  title: string | LocalizedText,
  locale: "zh" | "en",
): string {
  return typeof title === "string" ? title : title[locale];
}

export interface OssRepoItem {
  fullName: string;
  url: string;
  stars: number;
  forks: number;
  summary: LocalizedText;
  languages: { name: string; pct: number; color: string }[];
  era: string;
}

export interface TimelineEra {
  period: string;
  badge: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
}

export const PROFILE = {
  name: "Katon",
  handle: "hellokaton",
  formerly: "biezhi",
  email: "hellokaton@gmail.com",
  url: "https://hellokaton.me",
  avatar: "/hi.webp",
  location: {
    zh: "UTC+8",
    en: "UTC+8",
    coords: "UTC+8",
    timezone: "Asia/Shanghai",
  },
  fallbackStats: {
    totalStars: 24300,
    personalStars: 13633,
    orgStars: 10667,
    contributions12m: 34888,
    githubFollowers: 5190,
    xFollowers: 11933,
    youtubeSubscribers: "20k+",
    xiaohongshuFollowers: "14k+",
    publicOriginalRepos: 81,
    yearsCoding: 13,
  },
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "@hellokaton",
      metric: "5.1k · 24k★",
      url: "https://github.com/hellokaton",
    },
    {
      id: "x",
      label: "X / Twitter",
      handle: "@hellokaton",
      metric: "11.9k",
      url: "https://x.com/hellokaton",
    },
    {
      id: "youtube",
      label: "YouTube",
      handle: "@hellokaton",
      metric: "20k+",
      url: "https://youtube.com/@hellokaton",
    },
    {
      id: "zhihu",
      label: "知乎 / Zhihu",
      handle: "@hellokaton",
      metric: "Tech Essays",
      url: "https://www.zhihu.com/people/hellokaton",
    },
    {
      id: "coffee",
      label: "Buy Me a Coffee",
      handle: "hellokaton",
      metric: "Support OSS",
      url: "https://buymeacoffee.com/hellokaton",
    },
    {
      id: "email",
      label: "Email",
      handle: "hellokaton@gmail.com",
      metric: "Direct",
      url: "mailto:hellokaton@gmail.com",
    },
  ],
  radar: [
    { label: "AI AGENTS", score: 98 },
    { label: "SHIPPING", score: 99 },
    { label: "CRAFT", score: 95 },
    { label: "SYSTEMS", score: 97 },
    { label: "OSS SCALE", score: 98 },
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "blade",
    title: "Blade",
    subtitle: {
      zh: "给编程 Agent 的 Java 全栈框架",
      en: "Full-Stack Java Framework for Coding Agents",
    },
    description: {
      zh: "说出你要做什么，一小时后它已经上线。内置 Java 27、Postgres、类型化 React 页面、启动前 SQL 核对、断点续跑任务与开箱即用 MCP，1 容器即可让 Claude Code / Codex / Gemini 稳定交付生产应用，累计 5,865+ Stars。",
      en: "Say what you want to build. An hour later, it's live. Full-stack Java for coding agents—Java 27, Postgres, typed React pages, startup SQL checks, durable jobs, and built-in MCP in one project (5,865+★).",
    },
    category: "agent-mcp",
    year: "2015–2026",
    metric: "5.8k★ · Blade 3.0",
    featured: true,
    image: "/images/blade_hero.webp",
    visualType: "blade",
    liveUrl: "https://bladejava.dev",
    repoUrl: "https://github.com/lets-blade/blade",
    stack: ["Java 27", "Postgres", "Typed React", "Durable Jobs", "MCP"],
  },
  {
    id: "little-years",
    title: {
      zh: "少走弯路 · Little Years",
      en: "Little Years",
    },
    subtitle: {
      zh: "写给中国年轻父母的 20–36 个月科学养育互动小书",
      en: "Interactive Parenting Guide (20–36 Months)",
    },
    description: {
      zh: "不想靠打骂、又怕惯坏孩子？用 Monocle × 企鹅布面装帧打造的 13 章在线带娃实战手册，含双镜头心智图、暖金荧光划线、10 秒降温短话术，并附 /prompt.md 让 AI Agent 一句话复刻任意月龄版本。",
      en: "A 13-chapter clothbound-inspired web book for parents of toddlers: 10-second meltdown scripts, practical mental models, and a /prompt.md that lets any AI agent generate an edition for another age in one prompt.",
    },
    category: "ai-product",
    year: "2026",
    metric: "Web Book · /prompt.md",
    featured: true,
    image: "/images/little_years_hero.webp",
    liveUrl: "https://little-years.hellokaton.me",
    stack: [
      "Interactive Web Book",
      "Editorial Design",
      "Agent Prompt",
      "Zero-JS Static",
    ],
  },
  {
    id: "where-tea-grows",
    title: {
      zh: "茶生何处",
      en: "Where Tea Grows",
    },
    subtitle: {
      zh: "按产地认中国茶",
      en: "Chinese Tea by Place",
    },
    description: {
      zh: "从产地讲中国茶：长在哪座山、采哪一叶、怎么泡，包装上的字又是什么意思。",
      en: "A guide to Chinese tea by where it grows: the hill, the leaf, how to brew it, and what the words on the packet mean.",
    },
    category: "content-site",
    year: "2026",
    metric: "Live · EN / 中文",
    featured: true,
    image: "/images/where_tea_grows_hero.webp",
    liveUrl: "https://whereteagrows.com",
    stack: ["Astro", "TypeScript", "Cloudflare Workers"],
  },
  {
    id: "y2k-agent-themes",
    title: "Y2K Agent Themes",
    subtitle: {
      zh: "2008 网吧风 AI 编程工具主题皮肤",
      en: "2008 Chinese Internet Café Themes for AI Agents",
    },
    description: {
      zh: "把 2026 年的 AI 编程 Agent 直接开回 2008 年网吧：9 套 QQ / QQ 空间 / 农场 / 宠物全量浅深双色皮肤，支持 T3 Code、Codex Desktop 与 DeepSeek Harness，一句话安装。",
      en: "Take your 2026 AI coding agent back to a 2008 Chinese internet café. 9 nostalgic QQ, QZone, Farm, and Pet themes (light & dark) for T3 Code, Codex, and DeepSeek Harness.",
    },
    category: "agent-mcp",
    year: "2026",
    metric: "T3 & DSH · 9 Themes",
    featured: true,
    image: "/images/y2k_themes_hero.webp",
    liveUrl: "https://y2k-agent-themes.hellokaton.me",
    repoUrl: "https://github.com/hellokaton/y2k-agent-themes",
    stack: ["T3 Code", "DeepSeek Harness", "CSS Architecture", "Python"],
  },
  {
    id: "game-copycat",
    title: "game-copycat",
    subtitle: {
      zh: "一句 Prompt 端到端复刻游戏的 Agent Skill",
      en: "Clone Any Web Game in One Prompt",
    },
    description: {
      zh: "看见一款游戏，交付一款游戏：支持 Claude Code、Codex 与 Cursor 的开源 Agent Skill，自动跑通规则调研、可证明正确关卡内核、原创视觉与真实浏览器实玩验收。",
      en: "See a game, ship a game. An open-source Agent Skill for Claude Code and Codex that builds verified levels, original art, and browser-tested playable web games.",
    },
    category: "agent-mcp",
    year: "2026",
    metric: "23★ · Agent Skill",
    featured: true,
    image: "/images/game_copycat_pourlab.webp",
    repoUrl: "https://github.com/hellokaton/game-copycat",
    stack: ["Agent Skill", "SKILL.md", "TypeScript", "Playwright Verify"],
  },
  {
    id: "artifox",
    title: "Artifox",
    subtitle: {
      zh: "面向创作者与个人品牌的 AI 图像视频工作台",
      en: "AI Image & Video Studio for Creators",
    },
    description: {
      zh: "独立打造的 AI 图像与视频创作 SaaS 平台，围绕社交媒体视觉生产流优化生成、风格一致性与异步渲染管线，让创作者高效产出高辨识度视觉素材。",
      en: "An AI image and video studio built for creators—multi-model pipelines, async rendering, and consistent brand visuals.",
    },
    category: "ai-product",
    year: "2025–2026",
    metric: "Production SaaS",
    featured: true,
    image: "/images/artifox_hero.webp",
    visualType: "artifox",
    liveUrl: "https://artifox.app",
    stack: ["Next.js", "PostgreSQL 18", "Redis 8", "AI Media Workers"],
  },
  {
    id: "china-ranking",
    title: "China GitHub Ranking",
    subtitle: {
      zh: "中国区 GitHub 真实开发者排行榜",
      en: "China GitHub Developer Ranking",
    },
    description: {
      zh: "区分中国区 GitHub 真实代码开发者与 Markdown 工程师，终端卡片视觉呈现，通过 GitHub Actions 每日全自动抓取与静态构建发布。",
      en: "Separates real code contributors from Markdown-only accounts on GitHub in China. Terminal-style cards, rebuilt daily via GitHub Actions.",
    },
    category: "dev-tool",
    year: "2025–2026",
    metric: "312★ · Daily CI",
    featured: true,
    image: "/images/ranking_hero.webp",
    liveUrl: "https://china-ranking.vercel.app",
    repoUrl: "https://github.com/hellokaton/china-ranking",
    stack: ["Astro", "Tailwind CSS", "GitHub Actions", "GraphQL"],
  },
  {
    id: "unsplash-mcp-server",
    title: "unsplash-mcp-server",
    subtitle: {
      zh: "面向 AI Agent 的 Unsplash MCP 服务端",
      en: "Unsplash Image Search MCP Server",
    },
    description: {
      zh: "轻量稳定的 Model Context Protocol (MCP) 服务端，让 Claude Desktop、Cursor、Claude Code 等 AI Agent 原生检索高质量无版权摄影图源。",
      en: "A lightweight Model Context Protocol (MCP) server that gives Claude, Cursor, and coding agents native Unsplash search with clean metadata.",
    },
    category: "agent-mcp",
    year: "2025–2026",
    metric: "240★ · Python MCP",
    featured: true,
    image: "/images/unsplash_mcp.png",
    repoUrl: "https://github.com/hellokaton/unsplash-mcp-server",
    stack: ["Python", "MCP Protocol", "FastMCP", "Unsplash API"],
  },
  {
    id: "namesage",
    title: "NameSage",
    subtitle: {
      zh: "新野蛮主义风格的 AI 中文取名应用",
      en: "AI Chinese Name Generator",
    },
    description: {
      zh: "帮助海外用户获得兼具文化意涵与音韵美感的中文名字，结合 DeepSeek 推理与醒目的新野蛮主义暗黑网格视觉，已服务 12,000+ 用户。",
      en: "Generates authentic, meaningful Chinese names for non-native speakers with DeepSeek, wrapped in a dark Neobrutalist UI (12,000+ users).",
    },
    category: "ai-product",
    year: "2025",
    metric: "49★ · 12k+ Users",
    featured: true,
    image: "/images/namesage_hero.webp",
    liveUrl: "https://namesage.hellokaton.me",
    repoUrl: "https://github.com/hellokaton/namesage",
    stack: ["Next.js", "AI SDK", "DeepSeek", "Neobrutalism"],
  },
  {
    id: "just-icon",
    title: "just-icon",
    subtitle: {
      zh: "Go 编写的 AI 图标生成命令行工具",
      en: "AI App Icon Generator CLI in Go",
    },
    description: {
      zh: "单文件二进制 CLI 工具，在终端用自然语言直接生成并导出多尺寸应用图标资产，无缝嵌入现代前端与移动端开发流。",
      en: "Single-binary Go CLI that generates and exports multi-size app icons straight from your terminal.",
    },
    category: "dev-tool",
    year: "2025",
    metric: "144★ · Go CLI",
    featured: false,
    image: "/images/justicon_camera.webp",
    repoUrl: "https://github.com/hellokaton/just-icon",
    stack: ["Go", "CLI", "AI Image Gen"],
  },
  {
    id: "yingshu",
    title: {
      zh: "荧数 Yingshu",
      en: "Yingshu",
    },
    subtitle: {
      zh: "社交媒体粉丝里程碑动画工坊",
      en: "Follower Milestone Animation Studio",
    },
    description: {
      zh: "为创作者快速生成高质感粉丝破千/破万庆祝动效视频与卡片，支持彩蛋、星星、烟花等多种物理粒子预设与自定义品牌配置。",
      en: "Create animated follower milestone videos and cards with confetti, starfield, and firework presets.",
    },
    category: "ai-product",
    year: "2025",
    metric: "Live Studio",
    featured: false,
    image: "/images/yingshu_hero.webp",
    liveUrl: "https://yingshu.hellokaton.me",
    stack: ["Next.js", "Canvas Confetti", "Motion"],
  },
  {
    id: "bioify",
    title: "Bioify",
    subtitle: {
      zh: "多平台 AI 社交简介定制工作台",
      en: "AI Social Bio Studio",
    },
    description: {
      zh: "支持 X、Instagram、TikTok 等多平台语气的 AI 个人简介生成与实时档案预览工具，所见即所得打磨个人第一印象。",
      en: "Write tailored bios for X, Instagram, and TikTok with live profile previews and tone controls.",
    },
    category: "ai-product",
    year: "2025",
    metric: "Live Product",
    featured: false,
    image: "/images/bioify_hero.webp",
    liveUrl: "https://bioify.hellokaton.me",
    stack: ["Next.js", "Hono", "AI SDK", "shadcn/ui"],
  },
  {
    id: "text-polish",
    title: "Text Polish Extension",
    subtitle: {
      zh: "WXT 划词 AI 翻译与润色 Chrome 扩展",
      en: "Inline AI Writing & Translation Extension",
    },
    description: {
      zh: "基于 WXT 与 shadcn/ui 构建的极简浏览器扩展，选中任意网页文本即刻唤出悬浮菜单完成翻译、解释或一键润色复制。",
      en: "Chrome extension built with WXT and shadcn/ui. Highlight any text on the web to translate, explain, or polish it inline.",
    },
    category: "dev-tool",
    year: "2025",
    metric: "114★ · Chrome Ext",
    featured: false,
    image: "/images/text_polish.jpg",
    repoUrl: "https://github.com/hellokaton/text-polish-chrome-extension",
    stack: ["WXT", "TypeScript", "shadcn/ui", "React"],
  },
  {
    id: "remove-bg",
    title: "Remove BG",
    subtitle: {
      zh: "一键 AI 去除图片背景应用",
      en: "One-Click AI Background Remover",
    },
    description: {
      zh: "轻量极速的在线智能抠图工具，零门槛拖放即得透明底 PNG，面向电商与创作者高频工作流。",
      en: "Drop an image, get a transparent PNG in seconds—built for fast creator and e-commerce workflows.",
    },
    category: "ai-product",
    year: "2025",
    metric: "94★ · Live App",
    featured: false,
    image: "/images/game_copycat_sweetpop.png",
    liveUrl: "https://rmbg.hellokaton.me",
    repoUrl: "https://github.com/hellokaton/remove-bg",
    stack: ["Next.js", "TypeScript", "AI Vision"],
  },
  {
    id: "nes-ascii-app",
    title: "NES ASCII Generator",
    subtitle: {
      zh: "复古 8-bit 风格 AI 字符画生成器",
      en: "8-Bit AI ASCII Art Generator",
    },
    description: {
      zh: "结合 NES.css 像素美学与 AI 生成能力，将任意文案一键转为适合代码注释、终端横幅与社交分享的艺术字符画。",
      en: "Turns plain text into 8-bit ASCII art for terminal banners, code comments, and social posts.",
    },
    category: "dev-tool",
    year: "2025",
    metric: "Live App",
    featured: false,
    image: "/images/nes_ascii_hero.webp",
    liveUrl: "https://nes-ascii-app.vercel.app",
    repoUrl: "https://github.com/hellokaton/nes-ascii-app",
    stack: ["Nuxt", "NES.css", "AI SDK"],
  },
  {
    id: "tale",
    title: "Tale Blog Engine",
    subtitle: {
      zh: "基于 Blade 的极简独立博客系统",
      en: "Lightweight Java Blog Engine",
    },
    description: {
      zh: "使用自研 Blade 框架与 SQLite 打造的独立博客引擎，极低内存占用、优雅主题体系，累计收获 4,801+ Stars。",
      en: "Self-hosted Java blog engine built on Blade and SQLite with a tiny footprint (4,801+★).",
    },
    category: "oss",
    year: "2017–2023",
    metric: "4,801★ · Java OSS",
    featured: false,
    image: "/images/anima.png",
    repoUrl: "https://github.com/otale/tale",
    stack: ["Java", "Blade", "SQLite", "Markdown"],
  },
];

export const OSS_LEDGER: OssRepoItem[] = [
  {
    fullName: "lets-blade/blade",
    url: "https://github.com/lets-blade/blade",
    stars: 5865,
    forks: 1150,
    summary: {
      zh: "给编程 Agent 的 Java 全栈框架：Postgres、类型化 React、断点续跑与内置 MCP",
      en: "Full-stack Java for coding agents: Postgres, typed React, durable jobs & built-in MCP",
    },
    languages: [
      { name: "Java", pct: 94, color: "#b07219" },
      { name: "TypeScript", pct: 6, color: "#3178c6" },
    ],
    era: "3.0 · AI Era",
  },
  {
    fullName: "otale/tale",
    url: "https://github.com/otale/tale",
    stars: 4801,
    forks: 1620,
    summary: {
      zh: "基于 Blade 构建的优雅轻量级独立博客系统",
      en: "Lightweight self-hosted Java blog engine built on Blade",
    },
    languages: [
      { name: "Java", pct: 76, color: "#b07219" },
      { name: "JavaScript", pct: 16, color: "#f1e05a" },
      { name: "CSS", pct: 8, color: "#563d7c" },
    ],
    era: "OSS Flagship",
  },
  {
    fullName: "hellokaton/java-bible",
    url: "https://github.com/hellokaton/java-bible",
    stars: 2951,
    forks: 651,
    summary: {
      zh: "系统化后端架构、IoC/AOP、设计模式与 Linux 工程笔记",
      en: "Backend architecture, design patterns, and Linux engineering notes",
    },
    languages: [{ name: "Markdown", pct: 100, color: "#7b8cff" }],
    era: "Knowledge",
  },
  {
    fullName: "hellokaton/30-seconds-of-java8",
    url: "https://github.com/hellokaton/30-seconds-of-java8",
    stars: 2392,
    forks: 422,
    summary: {
      zh: "30 秒速查函数式编程与现代 Java 精选代码片段集",
      en: "Bite-sized modern Java functional code snippets",
    },
    languages: [{ name: "Java", pct: 100, color: "#b07219" }],
    era: "Knowledge",
  },
  {
    fullName: "hellokaton/oh-my-email",
    url: "https://github.com/hellokaton/oh-my-email",
    stars: 728,
    forks: 215,
    summary: {
      zh: "极简流式 API 的 Java 邮件发送组件库",
      en: "Minimal fluent-API Java email library with templates",
    },
    languages: [{ name: "Java", pct: 100, color: "#b07219" }],
    era: "Library",
  },
  {
    fullName: "hellokaton/china-ranking",
    url: "https://github.com/hellokaton/china-ranking",
    stars: 312,
    forks: 22,
    summary: {
      zh: "每日自动更新的中国区 GitHub 真实开发者排行榜",
      en: "Daily-updated ranking of Chinese GitHub developers",
    },
    languages: [
      { name: "Astro", pct: 68, color: "#ff5a03" },
      { name: "TypeScript", pct: 32, color: "#3178c6" },
    ],
    era: "2025–2026",
  },
  {
    fullName: "hellokaton/unsplash-mcp-server",
    url: "https://github.com/hellokaton/unsplash-mcp-server",
    stars: 240,
    forks: 25,
    summary: {
      zh: "面向 Claude / Cursor / Codex 的 Unsplash 图片检索 MCP Server",
      en: "MCP server for Unsplash image search",
    },
    languages: [{ name: "Python", pct: 100, color: "#3572a5" }],
    era: "AI / MCP",
  },
  {
    fullName: "hellokaton/just-icon",
    url: "https://github.com/hellokaton/just-icon",
    stars: 144,
    forks: 8,
    summary: {
      zh: "Go 编写的 AI 图标生成命令行工具",
      en: "Single-binary Go CLI for AI app icons",
    },
    languages: [{ name: "Go", pct: 100, color: "#00add8" }],
    era: "AI / CLI",
  },
];

export const TIMELINE: TimelineEra[] = [
  {
    period: "2024 — NOW",
    badge: { zh: "AI NATIVE ERA", en: "AI NATIVE ERA" },
    title: {
      zh: "AI Native Builder · Agent Harness 与独立产品矩阵",
      en: "AI Native Builder · Agent Harnesses & Indie Products",
    },
    summary: {
      zh: "全面转向 AI 原生工程范式：以多 Agent 编排、MCP 协议、Agent Skills 与自动化验证管线重构软件交付速度，近一年创下 34,888+ 工程提交。",
      en: "All-in on agentic engineering—building multi-agent harnesses, MCP servers, Agent Skills, and AI-native products at 34.8k+ contributions a year.",
    },
    highlights: [
      {
        zh: "将 5.8k★ 开源框架 Blade 重构演进为 Blade 3.0（bladejava.dev）——给编程 Agent 的全栈 Java 框架（启动前 SQL 核对 + 断点续跑 + 内置 MCP）",
        en: "Rebuilt Blade (5.8k★) into Blade 3.0 (bladejava.dev)—a full-stack Java framework for coding agents with startup SQL checks, durable jobs, and built-in MCP",
      },
      {
        zh: "构建 Artifox（artifox.app），面向创作者与个人品牌的 AI 图像视频工作台",
        en: "Built Artifox (artifox.app), an AI image and video studio for creators",
      },
      {
        zh: "开源 game-copycat（Agent Skill）、unsplash-mcp-server（240★）、just-icon（144★）、y2k-agent-themes 等新一代 AI 生态工具",
        en: "Open-sourced game-copycat (Agent Skill), unsplash-mcp-server (240★), just-icon (144★), and y2k-agent-themes",
      },
      {
        zh: "在 X（11.9k+）与小红书（14k+，Veo 视觉实验）持续公开分享 AI 产品与工程实践",
        en: "Sharing AI products, agent workflows, and visual experiments in public on X (11.9k+) and RedNote (14k+)",
      },
    ],
  },
  {
    period: "2016 — 2023",
    badge: { zh: "OPEN SOURCE & CREATOR", en: "OPEN SOURCE & CREATOR" },
    title: {
      zh: "24,000+ Stars 开源作者与技术内容创作者",
      en: "Open-Source Author (24k+ Stars) & Educator",
    },
    summary: {
      zh: "长期深耕开发者基础设施与开源社区，以极简优雅的 API 设计哲学打造多个千星级项目，并通过视频教程陪伴数万名工程师成长。",
      en: "Built minimalist developer frameworks and libraries totaling 24,000+ GitHub stars, and taught tens of thousands of engineers through video courses.",
    },
    highlights: [
      {
        zh: "创作 Java MVC 框架 Blade（5,866★）与独立博客引擎 Tale（4,801★）",
        en: "Created the Blade MVC framework (5,866★) and Tale self-hosted blog engine (4,801★)",
      },
      {
        zh: "开源 java-bible（2.9k★）、30-seconds-of-java8（2.4k★）、oh-my-email（728★）、anima（230★）等 80+ 原创仓",
        en: "Published 80+ original repos including java-bible (2.9k★), 30-seconds-of-java8 (2.4k★), oh-my-email (728★), and anima (230★)",
      },
      {
        zh: "YouTube 技术频道（@hellokaton）积累 20,000+ 开发者订阅",
        en: "Grew the @hellokaton YouTube dev channel to 20,000+ subscribers",
      },
    ],
  },
  {
    period: "SYSTEMS FOUNDATION",
    badge: { zh: "HIGH-SCALE ARCHITECTURE", en: "HIGH-SCALE ARCHITECTURE" },
    title: {
      zh: "高并发金融交易、十万商户财税 SaaS 与开放平台架构",
      en: "Financial Systems, Tax SaaS & Open Platforms",
    },
    summary: {
      zh: "在真实高并发商业生产环境中锤炼出的底层架构功底，是今天能把 AI Agent 从玩具推进到生产级可靠系统的根基。",
      en: "Years of running production financial and enterprise SaaS systems—the engineering discipline behind taking AI agents from demos to production.",
    },
    highlights: [
      {
        zh: "设计金融交易核心系统架构，历经百万级高并发流量考验",
        en: "Architected core financial trading systems handling million-scale concurrent traffic",
      },
      {
        zh: "主导财税 SaaS 平台研发，稳定服务超 100,000 家企业商户开票与税务流转",
        en: "Led engineering for a tax and invoicing SaaS serving 100,000+ businesses",
      },
      {
        zh: "搭建企业级集成开放平台，实现复杂多方接口的统一治理与高可用对接",
        en: "Built an enterprise open platform unifying complex multi-party API integrations",
      },
    ],
  },
];
