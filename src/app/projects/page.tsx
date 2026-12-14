import type { Metadata } from "next";
import AnimatedSection from "@/components/AnimatedSection";
import Split3D from "@/components/Split3D";
import { ProjectCard } from "@/components/ui";
import { projects } from "@/lib/projects";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Projects — Abhay Garodi",
  description: "Enterprise platforms, AI tools, full-stack web apps, mobile apps and a browser game built by Abhay Garodi.",
  path: "/projects",
});

export default function ProjectsPage() {
  const [featured, ...rest] = projects;
  const live = projects.filter((p) => p.status === "Live").length;

  return (
    <div className="page pt-12 pb-20 sm:pt-16 lg:pt-24">
      <AnimatedSection>
        <header className="max-w-3xl">
          <p className="eyebrow">Projects</p>
          <h1 className="text-3d-sm mt-3 text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] text-ink">
            <Split3D text="Things I've built" />
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">
            Enterprise platforms, AI tools, full-stack web apps, mobile apps and a browser game, from work and from my own time.
          </p>
          <p className="mt-4 text-sm text-ink-subtle">
            {projects.length} projects · {live} live
          </p>
        </header>
      </AnimatedSection>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        <AnimatedSection className="md:col-span-2">
          <ProjectCard project={featured} featured />
        </AnimatedSection>
        {rest.map((project, i) => (
          <AnimatedSection key={project.slug} delay={(i % 2) * 80}>
            <ProjectCard project={project} />
          </AnimatedSection>
        ))}
      </div>
    </div>
  );
}
