import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const locale = req.nextUrl.searchParams.get("locale") === "zh" ? "zh" : "en";

  const headline =
    locale === "zh"
      ? "AI Native Builder · 开源作者"
      : "AI Native Builder & Open-Source Author";
  const sub =
    locale === "zh"
      ? "24.3k+ GitHub Stars · Blade / Tale 作者 · 构建 Agent Harness、MCP 与 Artifox"
      : "24.3k+ GitHub Stars · Creator of Blade & Tale · Building Agent Harnesses, MCP & Artifox";

  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#08090c",
        color: "#f4f5f8",
        padding: "56px 64px",
        fontFamily: "system-ui, -apple-system, sans-serif",
        backgroundImage:
          "radial-gradient(circle at 82% 24%, rgba(123,140,255,0.22), transparent 48%), radial-gradient(circle at 18% 82%, rgba(212,168,88,0.14), transparent 45%)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 20,
          color: "#7b8cff",
          letterSpacing: "0.08em",
        }}
      >
        <span>FIG_000 // HELLOKATON.ME</span>
        <span style={{ color: "#98a0b3" }}>LLMS.TXT READY</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div
          style={{ fontSize: 72, fontWeight: 800, letterSpacing: "-0.03em" }}
        >
          Katon (@hellokaton)
        </div>
        <div style={{ fontSize: 34, color: "#d4a858", fontWeight: 600 }}>
          {headline}
        </div>
        <div style={{ fontSize: 24, color: "#98a0b3", maxWidth: 960 }}>
          {sub}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid #1d212e",
          paddingTop: 24,
          fontSize: 22,
          color: "#98a0b3",
        }}
      >
        <span>24,300+ STARS</span>
        <span>34,888 COMMITS / YR</span>
        <span>5.1K GITHUB</span>
        <span>11.9K 𝕏</span>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
    },
  );
}
