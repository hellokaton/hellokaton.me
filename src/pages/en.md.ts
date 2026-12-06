import type { APIRoute } from "astro";
import { buildMarkdownMirror } from "@/lib/llms";

export const GET: APIRoute = () =>
  new Response(buildMarkdownMirror("en"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
