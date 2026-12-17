import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// Renders trusted markdown from /content. Raw HTML is not allowed.
export function MarkdownBody({ markdown }: { markdown: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ children }) => (
          <h1 className="text-4xl font-bold tracking-tight text-charcoal">{children}</h1>
        ),
        h2: ({ children }) => (
          <h2 className="mt-12 text-2xl font-semibold text-charcoal">{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 className="mt-8 text-lg font-semibold text-charcoal">{children}</h3>
        ),
        p: ({ children }) => <p className="mt-4 leading-relaxed text-gray-700">{children}</p>,
        ul: ({ children }) => (
          <ul className="mt-4 list-disc space-y-2 pl-6 text-gray-700">{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className="mt-4 list-decimal space-y-2 pl-6 text-gray-700">{children}</ol>
        ),
        a: ({ href, children }) => (
          <a
            href={href}
            className="font-medium text-orange-dark underline underline-offset-4 hover:text-charcoal"
            {...(href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {children}
          </a>
        ),
        table: ({ children }) => (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">{children}</table>
          </div>
        ),
        th: ({ children }) => (
          <th scope="col" className="border-b border-gray-300 px-3 py-2 font-semibold text-charcoal">
            {children}
          </th>
        ),
        td: ({ children }) => (
          <td className="border-b border-gray-200 px-3 py-2 align-top text-gray-700">{children}</td>
        ),
      }}
    >
      {markdown}
    </ReactMarkdown>
  );
}
