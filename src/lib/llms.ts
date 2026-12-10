import { OSS_LEDGER, PROFILE, PROJECTS, TIMELINE } from "@/data/profile";

export function buildLlmsTxt(): string {
  const featured = PROJECTS.filter((p) => p.featured)
    .map((p) => {
      const link = p.liveUrl || p.repoUrl || PROFILE.url;
      return `- [${p.title}](${link}) (${p.metric}): ${p.description.en}`;
    })
    .join("\n");

  const oss = OSS_LEDGER.slice(0, 6)
    .map(
      (r) =>
        `- [${r.fullName}](${r.url}) (${r.stars.toLocaleString()}★): ${r.summary.en}`,
    )
    .join("\n");

  return `# ${PROFILE.name} (@${PROFILE.handle}) — AI Native Builder & Open-Source Author

> Creator of Blade 3.0 (5.8k★, https://bladejava.dev — full-stack Java framework for coding agents) & Tale (4.8k★) with 24k+ cumulative GitHub stars and 34,888+ contributions in the past 12 months. Currently architecting AI agent harnesses, MCP servers, Agent Skills, and AI-native creator tools (Artifox).

## Machine-Readable Surfaces
- [Full Bilingual Dossier](${PROFILE.url}/llms-full.txt): Complete project archive, open-source ledger, and engineering timeline
- [English Portfolio Markdown](${PROFILE.url}/en.md): Clean Markdown mirror of the English homepage
- [Chinese Portfolio Markdown](${PROFILE.url}/zh.md): Clean Markdown mirror of the Chinese homepage

## Verified Scale
- GitHub: https://github.com/${PROFILE.handle} (${PROFILE.fallbackStats.githubFollowers.toLocaleString()}+ followers, ${PROFILE.fallbackStats.totalStars.toLocaleString()}+ cumulative stars, ${PROFILE.fallbackStats.contributions12m.toLocaleString()}+ 12-mo contributions)
- X / Twitter: https://x.com/${PROFILE.handle} (${PROFILE.fallbackStats.xFollowers.toLocaleString()}+ followers)
- YouTube: https://youtube.com/@${PROFILE.handle} (${PROFILE.fallbackStats.youtubeSubscribers} subscribers)
- Direct Email: ${PROFILE.email}

## Selected AI Products & Agent Artifacts
${featured}

## Flagship Open Source
${oss}
`;
}

export function buildLlmsFullTxt(): string {
  const allProjects = PROJECTS.map((p) => {
    const links = [
      p.liveUrl ? `Live: ${p.liveUrl}` : null,
      p.repoUrl ? `Repo: ${p.repoUrl}` : null,
    ]
      .filter(Boolean)
      .join(" | ");
    return `### ${p.title} (${p.year} · ${p.metric})
- **EN**: ${p.description.en}
- **ZH**: ${p.description.zh}
- **Stack**: ${p.stack.join(", ")}
- **Links**: ${links || PROFILE.url}`;
  }).join("\n\n");

  const timeline = TIMELINE.map(
    (t) =>
      `### ${t.period} — ${t.title.en} / ${t.title.zh}
${t.summary.en}
${t.highlights.map((h) => `- ${h.en}`).join("\n")}`,
  ).join("\n\n");

  return `${buildLlmsTxt()}

---

## Complete Artifact Archive (${PROJECTS.length} Shipped Projects)

${allProjects}

---

## Engineering Evolution

${timeline}
`;
}

export function buildMarkdownMirror(locale: "en" | "zh"): string {
  const isZh = locale === "zh";
  const header = isZh
    ? `# ${PROFILE.name} (@${PROFILE.handle}) — AI Native Builder · 开源作者`
    : `# ${PROFILE.name} (@${PROFILE.handle}) — AI Native Builder & Open-Source Author`;

  const intro = isZh
    ? `过去十余年从金融交易架构、10 万商户财税 SaaS 到写出 24k+ Stars 开源框架（Blade / Tale）；如今把 Blade 3.0（bladejava.dev）演进为给编程 Agent 的 Java 全栈框架，并持续交付多 Agent 编排、MCP 服务端、Agent Skills 与 Artifox。`
    : `13 years from high-concurrency financial & tax SaaS systems and 24k+ GitHub stars (Blade & Tale) to evolving Blade 3.0 (bladejava.dev) into a full-stack Java framework for coding agents alongside multi-agent harnesses, MCP servers, Agent Skills, and Artifox.`;

  const list = PROJECTS.map((p) => {
    const url = p.liveUrl || p.repoUrl || PROFILE.url;
    return `- **[${p.title}](${url})** (${p.year} · ${p.metric}) — ${p.description[locale]}`;
  }).join("\n");

  return `${header}

> ${intro}

## ${isZh ? "代表作品" : "Selected Work"}

${list}

## ${isZh ? "联系与链接" : "Links"}
- Website: ${locale === "zh" ? `${PROFILE.url}/` : `${PROFILE.url}/en/`}
- Agent Index: ${PROFILE.url}/llms.txt
- GitHub: https://github.com/${PROFILE.handle}
- X: https://x.com/${PROFILE.handle}
- Email: ${PROFILE.email}
`;
}
