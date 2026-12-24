import { type CollectionEntry, getCollection } from "astro:content";
import { nav } from "../data/site";

export type Lang = "en" | "it";

export interface Version {
  lang: Lang;
  entry: CollectionEntry<"blog">;
}

export interface Post {
  slug: string;
  href: string;
  /** English first when both exist; the first one is the default. */
  versions: [Version, ...Version[]];
}

/** Published posts, newest first. Drafts are included only in development. */
export async function getPosts(): Promise<Post[]> {
  const entries = await getCollection("blog", ({ data }) => import.meta.env.DEV || !data.draft);
  const posts = new Map<string, Post>();
  // Ids are "<slug>/en" and "<slug>/it", so sorting them puts English first.
  for (const entry of entries.sort((a, b) => a.id.localeCompare(b.id))) {
    const [slug, lang] = entry.id.split("/") as [string, Lang];
    const post = posts.get(slug);
    if (post) post.versions.push({ lang, entry });
    else posts.set(slug, { slug, href: `/blog/${slug}/`, versions: [{ lang, entry }] });
  }
  const time = (p: Post) => p.versions[0].entry.data.date.getTime();
  return [...posts.values()].sort((a, b) => time(b) - time(a));
}

/** The site sections; the blog is listed only once it has something to read. */
export async function getNav() {
  const empty = (await getPosts()).length === 0;
  return nav.filter((link) => !(empty && link.href === "/blog/"));
}

export const formatDate = (date: Date, lang: Lang) =>
  date.toLocaleDateString(lang === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
