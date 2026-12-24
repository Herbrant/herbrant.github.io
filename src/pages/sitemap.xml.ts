import type { APIRoute } from "astro";
import { getNav, getPosts } from "../lib/blog";

// Served at /sitemap.xml, the address search engines already know.
export const GET: APIRoute = async ({ site }) => {
  const [nav, posts] = await Promise.all([getNav(), getPosts()]);
  const urls = ["/", ...nav.map((l) => l.href), "/privacy/", ...posts.map((p) => p.href)].map((path) => `<url><loc>${new URL(path, site)}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="utf-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
