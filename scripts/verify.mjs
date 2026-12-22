import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { gzipSync } from "node:zlib";

const DIST = "dist";
const PUBLIC = "public";
const SRC = "src";

const failures = [];
const ok = (msg) => console.log(`  ✓ ${msg}`);
const fail = (msg) => {
  console.error(`  ✗ ${msg}`);
  failures.push(msg);
};

function walkFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(p));
    else out.push(p);
  }
  return out;
}

console.log("\n=== hellokaton.me Harness Verify ===\n");

// 1. Required routes & platform files
const requiredFiles = [
  "index.html",
  "zh/index.html",
  "en/index.html",
  "zh/projects/index.html",
  "en/projects/index.html",
  "llms.txt",
  "llms-full.txt",
  "zh.md",
  "en.md",
  "sitemap.xml",
  "404.html",
  "sw.js",
  "b28cbc2decb0641663d9dbf4acc75f0c.txt",
];
for (const rel of requiredFiles) {
  try {
    const sz = statSync(join(DIST, rel)).size;
    if (sz === 0) fail(`Empty output file: dist/${rel}`);
  } catch {
    fail(`Missing required output: dist/${rel}`);
  }
}
if (failures.length === 0) {
  ok(`All ${requiredFiles.length} required static routes & platform files present`);
}

// 2. Homepage HTML payload & zero render-blocking external CSS/fonts
const homeHtml = readFileSync(join(DIST, "index.html"), "utf8");
const homeRawKb = Buffer.byteLength(homeHtml, "utf8") / 1024;
const homeGzKb = gzipSync(homeHtml, { level: 9 }).length / 1024;
const MAX_HTML_GZ_KB = 20.0;
if (homeGzKb <= MAX_HTML_GZ_KB) {
  ok(
    `Homepage HTML: ${homeRawKb.toFixed(1)} KB raw / ${homeGzKb.toFixed(1)} KB gz (budget <= ${MAX_HTML_GZ_KB} KB)`,
  );
} else {
  fail(
    `Homepage HTML gzipped ${homeGzKb.toFixed(1)} KB exceeds budget ${MAX_HTML_GZ_KB} KB`,
  );
}

if (homeHtml.includes('rel="stylesheet"')) {
  fail("Found render-blocking external <link rel='stylesheet'> in dist/index.html");
} else {
  ok("Zero render-blocking external CSS stylesheets");
}

if (homeHtml.includes("fonts.googleapis.com") || homeHtml.includes("fonts.gstatic.com")) {
  fail("Found third-party Google Fonts reference in dist/index.html");
} else {
  ok("Zero third-party font origins");
}

if (
  homeHtml.includes("data:font/woff2;base64,") &&
  homeHtml.includes("data:image/webp;base64,")
) {
  ok("Inlined Taste. serif font + Hero LQIP backdrop present");
} else {
  fail("Missing inlined Taste. font or Hero LQIP in dist/index.html");
}

// 3. Critical JS & zero React chunks
const astroAssets = readdirSync(join(DIST, "_astro"));
const reactChunks = astroAssets.filter(
  (f) => f.includes("react") || f.startsWith("client."),
);
if (reactChunks.length > 0) {
  fail(`Forbidden React runtime chunks found: ${reactChunks.join(", ")}`);
} else {
  ok(`Zero React chunks in dist/_astro/ (${astroAssets.length} lean chunks total)`);
}

const scriptMatches = [
  ...homeHtml.matchAll(/<script[^>]+src="\/_astro\/([^"]+)"/g),
].map((m) => m[1]);
const MAX_CRITICAL_JS_GZ_KB = 5.5;
const visited = new Set();
let totalCritRaw = 0;
let totalCritGz = 0;
let indirectionWrappers = 0;
function measureJs(file) {
  if (visited.has(file)) return;
  visited.add(file);
  const buf = readFileSync(join(DIST, "_astro", file));
  if (buf.length < 120) indirectionWrappers++;
  totalCritRaw += buf.length;
  totalCritGz += gzipSync(buf, { level: 9 }).length;
  const text = buf.toString("utf8");
  for (const m of text.matchAll(/import\s*(?:[^"']*from\s*)?["']\.\/([^"']+\.js)["']/g)) {
    measureJs(m[1]);
  }
}
for (const file of scriptMatches) measureJs(file);
if (indirectionWrappers > 0) {
  fail(`Found ${indirectionWrappers} tiny JS wrapper chunk(s) causing an extra waterfall RTT`);
} else if (totalCritGz / 1024 <= MAX_CRITICAL_JS_GZ_KB) {
  ok(
    `Homepage critical JS (${visited.size} file, 0 wrappers): ${(totalCritRaw / 1024).toFixed(1)} KB raw / ${(totalCritGz / 1024).toFixed(1)} KB gz (budget <= ${MAX_CRITICAL_JS_GZ_KB} KB)`,
  );
} else {
  fail(
    `Homepage critical JS ${(totalCritGz / 1024).toFixed(1)} KB gz exceeds budget ${MAX_CRITICAL_JS_GZ_KB} KB`,
  );
}

// 4. Zero unreferenced dead files in public/
const PRESERVED_PUBLIC = new Set([
  "b28cbc2decb0641663d9dbf4acc75f0c.txt",
  "robots.txt",
  "manifest.json",
  "og-card.png",
  "hi.webp",
  "hi-avatar.webp",
  "sw.js",
  "favicons/favicon.ico",
  "favicons/favicon-16x16.png",
  "favicons/favicon-32x32.png",
  "favicons/apple-icon-180x180.png",
]);
const srcCorpus = walkFiles(SRC)
  .map((f) => readFileSync(f, "utf8"))
  .join("\n");
const deadPublic = [];
for (const file of walkFiles(PUBLIC)) {
  const rel = relative(PUBLIC, file).replaceAll("\\", "/");
  if (PRESERVED_PUBLIC.has(rel)) continue;
  const base = rel.split("/").pop() || rel;
  if (!srcCorpus.includes(rel) && !srcCorpus.includes(base)) {
    deadPublic.push(rel);
  }
}
if (deadPublic.length > 0) {
  fail(`Unreferenced dead files in public/: ${deadPublic.join(", ")}`);
} else {
  ok("Zero unreferenced dead assets in public/");
}

// 5. Technical SEO & AI Discoverability invariants
const SITE = "https://hellokaton.me";
const sitemapXml = readFileSync(join(DIST, "sitemap.xml"), "utf8");
const sitemapUrls = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => m[1],
);
if (sitemapUrls.length === 0) {
  fail("dist/sitemap.xml contains no <loc> entries");
} else {
  const sitemapSet = new Set(sitemapUrls);
  let seoFailures = 0;

  if (sitemapUrls.some((u) => !u.endsWith("/") || u.endsWith(".txt"))) {
    fail(
      `Sitemap must only contain trailing-slash HTML URLs: ${sitemapUrls.join(", ")}`,
    );
    seoFailures++;
  }

  for (const url of sitemapUrls) {
    const relPath = url.replace(SITE, "").replace(/^\/+/, "");
    const htmlFile = join(DIST, relPath, "index.html");
    let html = "";
    try {
      html = readFileSync(htmlFile, "utf8");
    } catch {
      fail(`Sitemap URL ${url} missing built file ${htmlFile}`);
      seoFailures++;
      continue;
    }

    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (canonical !== url) {
      fail(`Canonical mismatch on ${htmlFile}: got ${canonical}, expected ${url}`);
      seoFailures++;
    }

    const description =
      html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
    if (description.length < 110 || description.length > 160) {
      fail(
        `Meta description on ${htmlFile} is ${description.length} chars (Ahrefs flags < 110 or > 160)`,
      );
      seoFailures++;
    }

    const hreflangs = [
      ...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g),
    ];
    for (const [, lang, href] of hreflangs) {
      if (!sitemapSet.has(href)) {
        fail(
          `Broken/non-canonical hreflang="${lang}" (${href}) on ${htmlFile} — not in sitemap`,
        );
        seoFailures++;
      }
    }

    if (html.includes('href="/zh/"')) {
      fail(`Internal link to non-canonical /zh/ found in ${htmlFile}`);
      seoFailures++;
    }

    if (!html.includes('"@type":"Organization"')) {
      fail(`Missing Organization JSON-LD schema in ${htmlFile}`);
      seoFailures++;
    }

    if (
      url.endsWith("/projects/") &&
      !html.includes('"@type":"ItemList"')
    ) {
      fail(`Missing ItemList JSON-LD schema on collection page ${htmlFile}`);
      seoFailures++;
    }
  }

  const zhAliasHtml = readFileSync(join(DIST, "zh/index.html"), "utf8");
  const zhAliasCanonical = zhAliasHtml.match(
    /<link rel="canonical" href="([^"]+)"/,
  )?.[1];
  if (zhAliasCanonical !== `${SITE}/`) {
    fail(
      `dist/zh/index.html must canonicalize to ${SITE}/ (got ${zhAliasCanonical})`,
    );
    seoFailures++;
  }

  const notFoundHtml = readFileSync(join(DIST, "404.html"), "utf8");
  if (
    !notFoundHtml.includes('content="noindex, nofollow"') ||
    notFoundHtml.includes('rel="canonical"')
  ) {
    fail("dist/404.html must have noindex, nofollow and no rel=canonical");
    seoFailures++;
  }

  const caddyfile = readFileSync("Caddyfile", "utf8");
  for (const rule of [
    "redir /zh / 301",
    "redir /zh/ / 301",
    "redir /en /en/ 301",
    "redir /zh/projects /zh/projects/ 301",
    "redir /en/projects /en/projects/ 301",
  ]) {
    if (!caddyfile.includes(rule)) {
      fail(`Missing canonical redirect rule in Caddyfile: ${rule}`);
      seoFailures++;
    }
  }

  if (seoFailures === 0) {
    ok(
      `SEO & hreflang invariants green (${sitemapUrls.length} canonical URLs, 0 non-canonical links, 404.html ready)`,
    );
  }
}

console.log("");
if (failures.length > 0) {
  console.error(`FAILED: ${failures.length} harness check(s) failed.`);
  process.exit(1);
}
console.log("PASSED: All Swiss-Army-Knife harness checks green!");
