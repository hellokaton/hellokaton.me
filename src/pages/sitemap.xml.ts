import type { APIRoute } from "astro";
import { PROFILE } from "@/data/profile";

const ROUTES = ["/zh/", "/en/", "/zh/projects/", "/en/projects/", "/llms.txt"];

export const GET: APIRoute = () => {
  const now = new Date().toISOString();
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((r) => `  <url><loc>${PROFILE.url}${r}</loc><lastmod>${now}</lastmod></url>`).join("\n")}
</urlset>`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
