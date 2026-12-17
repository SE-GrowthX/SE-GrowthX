import { readFile } from "node:fs/promises";
import path from "node:path";

export type LegalDocName = "privacy" | "terms" | "accessibility";

export async function getLegalDoc(name: LegalDocName): Promise<string> {
  "use cache";
  const file = path.join(process.cwd(), "content", "legal", `${name}.md`);
  return readFile(file, "utf8");
}

export function hasPlaceholders(markdown: string): boolean {
  return markdown.includes("TODO_REAL_CONTENT");
}
