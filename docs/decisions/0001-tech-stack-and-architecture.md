# ADR-0001：hellokaton.me 2026 升级架构与技术栈选型

> 决策日期：2026-12-06 | 状态：待 Katon 拍板确认

## 1. 核心决策点：前端框架选型

权重设定：
- **前沿性与 AI Builder 信号（25%）**：是否代表 2026 年底一线前沿栈，方便演示实时/Agent 能力
- **现有部署与迁移成本（25%）**：当前线上是 Dokploy + Next.js（支持 `standalone`）+ Umami，迁移风险越低越好
- **性能与双语 SEO（25%）**：首屏速度、`/en` & `/zh` 静态生成、`hreflang`、动态 OG、`/llms.txt`
- **生态与后续扩展（25%）**：未来加 AI Chat / Live GitHub Stats / MCP Endpoint / MDX Writing 的顺畅度

| 候选方案 | 前沿性 (25%) | 部署迁移 (25%) | 性能 & SEO (25%) | 扩展性 (25%) | 加权总分 | 核心结论 |
| --- | --- | --- | --- | --- | --- | --- |
| **A. Next.js 16.5 + React 19.3 + Tailwind v4.3 + next-intl 4（推荐）** | 9.5 | 9.5 | 9.0 | 9.8 | **9.45** | 平滑原地升级，零变更 Dokploy 拓扑；支持 React Compiler、`"use cache"`、动态 OG、`/llms.txt`、未来无缝加 AI Playground / MCP 端点 |
| **B. Astro 7.4 + React 19 Islands + Tailwind v4.3** | 9.2 | 7.0 | 9.8 | 7.8 | **8.45** | 纯静态内容极轻，但需重写全部构建/部署配置，且做动态 OG / API / 交互式 AI 实验不如 Next 顺手 |
| **C. 维持现状（Next.js 15.5 + React 18 + Tailwind v3）仅改 UI** | 5.0 | 10.0 | 7.5 | 6.5 | **7.25** | 无法满足“升级到最新最前沿技术栈”目标，且遗留 ESLint 8 / React 18 债 |

### 推荐决定
采用 **方案 A：`Next.js 16.5` + `React 19.3` + `Tailwind CSS 4.3` + `TypeScript 5.9+` + `next-intl 4` + `shadcn/ui (Radix)` + `Motion 15` + `Biome 2.6`**。

## 2. 配套架构决策

1. **国际化路由（EN / ZH）**：
   - 使用 `next-intl` v4 的 `[locale]` 动态段：默认根路径 `/` 按浏览器语言（或默认英文面向全球 + 一键切中文）路由至 `/en` 与 `/zh`，同时为所有页面输出 `alternates.languages`（`en` / `zh` / `x-default`）。
   - 所有文案与项目数据拆分为严格类型安全的双语结构，彻底消除硬编码中文与模板残留。
2. **Agent-Native 协议（2026 标配）**：
   - 提供 `/llms.txt`（精炼目录）、`/llms-full.txt`（完整双语背景与代表项目）、`/en.md` 与 `/zh.md`（纯 Markdown 个人主页镜像）。
   - 在 `<head>` 与 HTTP 响应头声明 `Link: </llms.txt>; rel="describedby"`。
3. **缓存策略修复**：
   - 移除 `next.config.ts` 中错误的全局 `/:path*` `Cache-Control: immutable`（只对 `/_next/static/*`、图片、视频启用长缓存，HTML 走正常 ISR / `revalidate`），避免发版后被 CDN 锁死旧版。
4. **数据驱动（实时但不拖慢首屏）**：
   - 使用 Next.js 16 `"use cache"` / `revalidate: 3600` 服务端拉取 GitHub 公开数据（Stars / Followers / 最近提交图），带优雅静态 fallback，零客户端 API 泄露、零闪烁。
5. **交互与体验克制原则**：
   - 取消 `BlurFade` 全局延迟瀑布流、取消 `Meteors`、取消 `ShinyButton`、取消底部浮动 `Dock`。
   - 启用 `⌘K` Command Palette（快速切换语言、暗亮模式、跳作品、复制邮箱、复制 `curl https://hellokaton.me/llms.txt`）。
   - 主按钮采用高对比克制实心风格（暗色模式下近白底深字 + 极细微投影，亮色模式下纯黑底白字），零渐变紫光“AI 味”。
