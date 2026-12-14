import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AnimatedSection from "@/components/AnimatedSection";
import SocialIcon from "@/components/SocialIcon";
import Split3D from "@/components/Split3D";
import { StatusBadge } from "@/components/ui";
import { projects, type Project } from "@/lib/projects";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};
  return pageMeta({
    title: `${project.title} — Abhay Garodi`,
    description: project.description,
    path: `/projects/${project.slug}`,
  });
}

function ProjectLinks({ links }: { links: Project["links"] }) {
  const real = links.filter((l) => l.href && l.href !== "#");
  if (real.length === 0) return null;
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {real.map((link, i) => {
        const isGitHub = link.href.includes("github.com");
        return (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={i === 0 ? "btn-primary" : "btn-secondary"}
          >
            {isGitHub ? (
              <SocialIcon name="github" />
            ) : (
              <span aria-hidden="true" className="icon text-[18px]">{link.icon ?? "open_in_new"}</span>
            )}
            {link.label}
          </a>
        );
      })}
    </div>
  );
}

function SubHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-6">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">
        <Split3D text={title} />
      </h2>
    </div>
  );
}

export default function ProjectCaseStudy({ params }: { params: { slug: string } }) {
  const index = projects.findIndex((p) => p.slug === params.slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const { caseStudy } = project;
  const tags = project.techTags ?? project.tags;

  return (
    <article className="page pt-10 pb-20 sm:pt-12 lg:pt-16">
      <Link
        href="/projects"
        className="group inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink transition-colors"
      >
        <span aria-hidden="true" className="icon text-[18px] transition-transform group-hover:-translate-x-0.5">
          arrow_back
        </span>
        All projects
      </Link>

      {/* Header */}
      <AnimatedSection>
        <header className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-12">
          <div>
            <p className="eyebrow">{caseStudy?.hero ?? "Project"}</p>
            <h1 className="text-3d-sm mt-3 text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] text-ink">
              <Split3D text={project.title} />
            </h1>
            {project.subtitle && <p className="mt-3 text-lg text-ink-subtle">{project.subtitle}</p>}
            <p className="mt-6 text-[17px] leading-relaxed text-ink-muted max-w-3xl">
              {project.longDescription ?? project.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>
            <ProjectLinks links={project.links} />
          </div>

          <div className="plate h-fit">
            <aside data-tilt="5" className="tilt card">
              <h2 className="px-5 pt-4 pb-3 text-sm font-medium text-ink border-b border-line">At a glance</h2>
              <dl className="divide-y divide-line text-sm">
                <div className="flex items-center justify-between gap-4 px-5 py-3">
                  <dt className="text-ink-subtle">Status</dt>
                  <dd>
                    <StatusBadge status={project.status} />
                  </dd>
                </div>
                {project.period && (
                  <div className="flex items-center justify-between gap-4 px-5 py-3">
                    <dt className="text-ink-subtle">Timeline</dt>
                    <dd className="font-medium text-ink text-right">{project.period}</dd>
                  </div>
                )}
                {project.metrics?.map((m) => (
                  <div key={m.label} className="flex items-center justify-between gap-4 px-5 py-3">
                    <dt className="text-ink-subtle">{m.label}</dt>
                    <dd className="font-medium text-ink text-right">{m.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </header>
      </AnimatedSection>

      {project.image && (
        <AnimatedSection>
          <figure className="card mt-12 overflow-hidden">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="block h-auto w-full"
            />
          </figure>
        </AnimatedSection>
      )}

      {caseStudy && (
        <>
          {/* Architecture */}
          <section className="mt-16 lg:mt-20 pt-12 border-t border-line">
            <AnimatedSection>
              <SubHeading eyebrow="Architecture" title="How it works" />
              <p className="text-[16px] leading-relaxed text-ink-muted max-w-3xl">{caseStudy.architectureDescription}</p>
              <ol className="mt-8 grid gap-4 md:grid-cols-3">
                {caseStudy.architectureFeatures.map((feature, i) => {
                  // Features are written as "Title: description"
                  const [head, ...body] = feature.split(": ");
                  const hasHead = body.length > 0 && head.length < 60;
                  return (
                    <li key={i} data-tilt="7" className="tilt card p-5">
                      <span className="lift text-3d-gold nums inline-block font-display text-2xl font-extrabold">{String(i + 1).padStart(2, "0")}</span>
                      {hasHead ? (
                        <>
                          <h3 className="mt-2 text-[15px] font-semibold text-ink">{head}</h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{body.join(": ")}</p>
                        </>
                      ) : (
                        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{feature}</p>
                      )}
                    </li>
                  );
                })}
              </ol>
            </AnimatedSection>
          </section>

          {/* Challenges */}
          <section className="mt-16 lg:mt-20 pt-12 border-t border-line">
            <AnimatedSection>
              <SubHeading eyebrow="Engineering" title="Challenges and solutions" />
            </AnimatedSection>
            <div className="flex flex-col gap-12">
              {caseStudy.challenges.map((c, i) => (
                <AnimatedSection key={c.title}>
                  <div className="grid gap-4 lg:grid-cols-[48px_minmax(0,1fr)]">
                    <span className="text-3d-gold nums font-display text-lg font-extrabold lg:pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold text-ink">{c.title}</h3>
                      <p className="mt-3 text-[16px] leading-relaxed text-ink-muted max-w-3xl">{c.description}</p>
                      {c.code && (
                        <pre className="code-block mt-5">
                          <code>{c.code}</code>
                        </pre>
                      )}
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </section>

          {/* Results */}
          <section className="mt-16 lg:mt-20 pt-12 border-t border-line">
            <AnimatedSection>
              <SubHeading eyebrow="Outcome" title="Results" />
              <dl className="grid gap-4 sm:grid-cols-3">
                {caseStudy.results.map((r) => (
                  <div key={r.label} data-tilt="8" className="tilt card px-6 py-6">
                    <dt className="lift-sm text-sm text-ink-subtle">{r.label}</dt>
                    <dd className="lift mt-1">
                      <span className="text-3d-gold nums inline-block text-3xl font-extrabold tracking-tight">{r.value}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </AnimatedSection>
          </section>
        </>
      )}

      {/* Next project */}
      <nav className="mt-16 lg:mt-20 pt-8 border-t border-line" aria-label="More projects">
        <Link
          href={`/projects/${next.slug}`}
          data-tilt="3"
          className="tilt card-link group flex items-center justify-between gap-6 p-6"
        >
          <div className="min-w-0">
            <p className="text-sm text-ink-subtle">Next project</p>
            <p className="mt-1 text-lg font-semibold text-ink group-hover:text-accent transition-colors truncate">
              {next.title}
            </p>
          </div>
          <span aria-hidden="true" className="icon text-[22px] text-ink-muted transition-transform group-hover:translate-x-1">
            arrow_forward
          </span>
        </Link>
      </nav>
    </article>
  );
}
