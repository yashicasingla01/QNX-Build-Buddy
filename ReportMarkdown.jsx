import ReactMarkdown from "react-markdown";

const heading = "mt-5 mb-2 font-heading text-foreground first:mt-0";
const body = "text-xs leading-relaxed text-muted-foreground";

export default function ReportMarkdown({ markdown }) {
  return (
    <ReactMarkdown
      components={{
        h1: ({ node, ...props }) => <h2 className={`${heading} text-lg`} {...props} />,
        h2: ({ node, ...props }) => <h3 className={`${heading} text-[15px]`} {...props} />,
        h3: ({ node, ...props }) => <h4 className={`${heading} text-[13px]`} {...props} />,
        p: ({ node, ...props }) => <p className={`mt-2 ${body}`} {...props} />,
        ul: ({ node, ...props }) => <ul className="mt-2 list-disc space-y-1 pl-5" {...props} />,
        ol: ({ node, ...props }) => <ol className="mt-2 list-decimal space-y-1 pl-5" {...props} />,
        li: ({ node, ...props }) => <li className={body} {...props} />,
        strong: ({ node, ...props }) => <strong className="font-medium text-foreground" {...props} />,
        code: ({ node, ...props }) => (
          <code className="rounded bg-white/[0.06] px-1 py-0.5 font-mono text-[10px] text-primary/90" {...props} />
        ),
        hr: ({ node, ...props }) => <hr className="my-4 border-border/60" {...props} />,
        blockquote: ({ node, ...props }) => (
          <blockquote className="mt-2 border-l-2 border-warning/40 pl-3 text-[11px] leading-relaxed text-muted-foreground" {...props} />
        ),
      }}
    >
      {markdown}
    </ReactMarkdown>
  );
}
