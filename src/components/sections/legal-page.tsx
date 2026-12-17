import { hasPlaceholders } from "@/lib/content/legal";
import { MarkdownBody } from "./markdown-body";

export function LegalPage({ markdown }: { markdown: string }) {
  const draft = hasPlaceholders(markdown);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {draft && (
          <p
            role="note"
            className="mb-10 rounded-lg border border-orange-dark/30 bg-orange/5 px-4 py-3 text-sm text-charcoal"
          >
            Draft. This page is not final and needs legal review before launch.
          </p>
        )}
        <article>
          <MarkdownBody markdown={markdown} />
        </article>
      </div>
    </section>
  );
}
