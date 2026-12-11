import SeverityBadge from "@/components/common/SeverityBadge";

export default function InsightCard({ insight }) {
  const steps = Array.isArray(insight.steps) ? insight.steps : [];

  return (
    <div className="panel p-5">
      <div className="flex flex-wrap items-center gap-2">
        <SeverityBadge severity={insight.severity} />
        <span className="rounded-md border border-border/70 px-1.5 py-0.5 text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
          {insight.category}
        </span>
        <span
          className={
            insight.source === "ai"
              ? "rounded-md border border-purple-400/30 bg-purple-400/10 px-1.5 py-0.5 text-[10px] uppercase tracking-[0.1em] text-purple-300"
              : "rounded-md border border-border/70 px-1.5 py-0.5 text-[10px] uppercase tracking-[0.1em] text-muted-foreground"
          }
        >
          {insight.source === "ai" ? "AI explanation" : "rule match"}
        </span>
        {typeof insight.confidence === "number" && (
          <span className="ml-auto text-[10px] text-muted-foreground">
            {Math.round(insight.confidence * 100)}% confidence
          </span>
        )}
      </div>

      <p className="mt-2.5 font-heading text-[15px] leading-snug text-foreground">{insight.title}</p>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{insight.explanation}</p>

      {steps.length > 0 && (
        <ol className="mt-3 space-y-1.5">
          {steps.map((step, index) => (
            <li key={index} className="flex gap-2.5 text-xs leading-relaxed text-foreground/90">
              <span className="mt-0.5 font-mono text-[10px] text-primary">{String(index + 1).padStart(2, "0")}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      )}

      {insight.evidence && (
        <pre className="mt-3 overflow-x-auto rounded-lg border border-border/70 bg-[#05080b] p-3 font-mono text-[10px] leading-relaxed text-muted-foreground">
          {insight.evidence}
        </pre>
      )}
    </div>
  );
