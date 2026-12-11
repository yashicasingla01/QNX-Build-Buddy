import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Cpu, FileCode2, Hammer } from "lucide-react";
import { cn } from "@/lib/utils";
import { timeAgo } from "@/lib/queries";

const STATUS = {
  healthy: "border-primary/30 bg-primary/10 text-primary",
  needs_attention: "border-warning/30 bg-warning/10 text-warning",
  critical: "border-destructive/30 bg-destructive/10 text-destructive",
  not_scanned: "border-border/70 bg-white/[0.03] text-muted-foreground",
};

export default function ProjectCard({ project }) {
  const status = STATUS[project.status] || STATUS.not_scanned;

  return (
    <div className="panel group flex flex-col gap-4 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link
            to="/projects/$projectId"
            params={{ projectId: project.id }}
            className="truncate font-heading text-[15px] font-medium text-foreground transition-colors hover:text-primary"
          >
            {project.name}
          </Link>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
            {project.description || "No description yet."}
          </p>
        </div>
        <span className={cn("shrink-0 rounded-md border px-2 py-0.5 text-[10px] font-medium capitalize", status)}>
          {(project.status || "not_scanned").replace("_", " ")}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1 rounded-md border border-border/70 px-2 py-0.5 font-mono">
          <Cpu className="h-3 w-3" />
          {project.target_arch || "unknown"}
        </span>
        <span className="inline-flex items-center gap-1 rounded-md border border-border/70 px-2 py-0.5 font-mono">
          <Hammer className="h-3 w-3" />
          {project.build_system || "unknown"}
        </span>
        <span className="inline-flex items-center gap-1 rounded-md border border-border/70 px-2 py-0.5 font-mono">
          <FileCode2 className="h-3 w-3" />
          {project.file_count || 0} files
        </span>
      </div>

      <div className="mt-auto flex items-end justify-between gap-3 border-t border-border/60 pt-3">
        <div>
          <p className="mono-label">Health</p>
          <p className="mt-1 font-heading text-lg leading-none text-foreground">
            {project.health_score || 0}
            <span className="text-xs text-muted-foreground">/100</span>
          </p>
        </div>
        <div className="text-right">
          <p className="mono-label">Last scan</p>
          <p className="mt-1 text-[11px] text-muted-foreground">{timeAgo(project.last_analyzed_date)}</p>
        </div>
        <Link
          to="/projects/$projectId"
          params={{ projectId: project.id }}
          className="inline-flex items-center gap-1 rounded-lg border border-border/70 px-2.5 py-1 text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
        >
          Open
          <ArrowUpRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}
