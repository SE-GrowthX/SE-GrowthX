import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

export interface MarkdownEntry<T> {
  slug: string;
  data: T;
  body: string;
}

// Reads every .md file in a content folder. A file is skipped when its frontmatter
// sets draft: true, so unfinished posts never reach the public site.
export async function loadMarkdownCollection<T extends { draft?: boolean }>(
  folder: string
): Promise<MarkdownEntry<T>[]> {
  "use cache";
  const dir = path.join(process.cwd(), "content", folder);
  const files = (await readdir(dir)).filter((name) => name.endsWith(".md"));

  const entries = await Promise.all(
    files.map(async (file) => {
      const raw = await readFile(path.join(dir, file), "utf8");
      const parsed = matter(raw);
      return {
        slug: file.replace(/\.md$/, ""),
        data: parsed.data as T,
        body: parsed.content,
      };
    })
  );

  return entries.filter((entry) => entry.data.draft !== true);
}

export async function getMarkdownEntry<T extends { draft?: boolean }>(
  folder: string,
  slug: string
): Promise<MarkdownEntry<T> | undefined> {
  const entries = await loadMarkdownCollection<T>(folder);
  return entries.find((entry) => entry.slug === slug);
}
