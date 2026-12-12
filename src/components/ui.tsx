import Link from "next/link";
import type { ReactNode } from "react";
import type { Project } from "@/lib/projects";
import Split3D from "./Split3D";
import Tilt from "./Tilt";

// A page section separated from the previous one by a full-width rule.
export function Section({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-line">
      <div className={`page py-16 lg:py-20 ${className}`}>{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  action,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="section-title">
          <Split3D text={title} />
        </h2>
        {lead && <p className="section-lead">{lead}</p>}
      </div>
      {action}
    </div>
  );
}

const statusStyle: Record<Project["status"], string> = {
  Live: "bg-ok",
  "In Development": "bg-warn",
  Stable: "bg-accent",
  Archived: "bg-ink-subtle",
};

export function StatusBadge({ status }: { status: Project["status"] }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted whitespace-nowrap">
      <span className={`w-1.5 h-1.5 rounded-full ${statusStyle[status]}`} />
      {status}
    </span>
  );
}

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const maxTags = featured ? 8 : 4;
  const extra = project.tags.length - maxTags;

  return (
    <Tilt className="h-full rounded-xl" max={featured ? 2.5 : 5}>
      <Link
        href={`/projects/${project.slug}`}
        className={`card-link depth group flex flex-col h-full ${featured ? "p-6 sm:p-8" : "p-6"}`}
      >
        <div className="depth flex items-start justify-between gap-4">
          <div className="depth lift-sm min-w-0">
            {featured && <p className="eyebrow mb-2">Featured</p>}
            <h3
              className={`text-ink group-hover:text-accent transition-colors ${
                featured
                  ? "text-2xl sm:text-[1.75rem] font-bold tracking-[-0.02em]"
                  : "text-lg font-semibold tracking-tight"
              }`}
            >
              {project.title}
            </h3>
            {project.subtitle && <p className="mt-1 text-sm text-ink-subtle">{project.subtitle}</p>}
          </div>
          <StatusBadge status={project.status} />
        </div>

        <p
          className={`mt-4 text-[15px] leading-relaxed text-ink-muted ${
            featured ? "max-w-3xl" : "line-clamp-3"
          }`}
        >
          {project.description}
        </p>

        <div className="mt-auto pt-5 flex flex-wrap items-center gap-1.5">
          {project.tags.slice(0, maxTags).map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
          {extra > 0 && <span className="chip">+{extra}</span>}
        </div>

        <div className="mt-5 pt-4 border-t border-line flex items-center justify-between text-sm">
          <span className="text-ink-subtle">{project.period}</span>
          <span className="inline-flex items-center gap-1 font-medium text-ink-muted group-hover:text-ink transition-colors">
            {project.caseStudy ? "Read case study" : "View project"}
            <span aria-hidden="true" className="icon text-[18px] transition-transform group-hover:translate-x-0.5">
              arrow_forward
            </span>
          </span>
        </div>
      </Link>
    </Tilt>
  );
}
