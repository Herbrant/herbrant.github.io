import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { site as info } from "../data/site";
import { getPosts } from "../lib/blog";

export const GET: APIRoute = async ({ site }) =>
  rss({
    title: `${info.name} · Blog`,
    description: `Posts by ${info.name}`,
    site: site!,
    items: (await getPosts()).map(({ href, versions: [{ entry }] }) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.date,
      link: href,
    })),
  });
