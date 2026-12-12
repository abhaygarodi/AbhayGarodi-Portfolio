import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import ContactForm from "@/components/ContactForm";
import HeroGlobe from "@/components/HeroGlobe";
import JsonLd from "@/components/JsonLd";
import SocialIcon from "@/components/SocialIcon";
import Split3D from "@/components/Split3D";
import { ProjectCard, Section, SectionHeading } from "@/components/ui";
import { projects } from "@/lib/projects";
import { defaultDescription, defaultTitle, pageMeta, profileJsonLd } from "@/lib/seo";
import { site, socials } from "@/lib/site";

export const metadata: Metadata = pageMeta({ title: defaultTitle, description: defaultDescription, path: "/" });

/* ── Content ── */

// What a recruiter needs in a few seconds
const snapshot = [
  {
    icon: "work",
    label: "Current role",
    value: "Junior Software Engineer",
    detail: "Ravulapati TecHub · since\u00a0Mar\u00a02026",
  },
  {
    icon: "code",
    label: "Core stack",
    value: "Java · Spring Boot · Go · Microservices",
    detail: "FastAPI · PostgreSQL · Redis · AWS",
  },
  {
    icon: "school",
    label: "Education",
    value: "PG-DAC, C-DAC Hyderabad",
    detail: "B.E. E&TC · CGPA 8.37 / 10",
  },
  {
    icon: "rocket_launch",
    label: "Track record",
    value: "7+ projects · 3+ live",
    detail: "22 GitHub repositories",
  },
];

const experience = [
  {
    role: "Junior Software Engineer",
    company: "Ravulapati TecHub Pvt. Ltd.",
    location: "Hyderabad, Telangana",
    period: "Mar 2026 – Present",
    type: "Full-time",
    points: [
      "Contributed to ImpactSuite AI, a multi-tenant SaaS platform for field-force automation and analytics, integrating Spring Boot microservices.",
      "Designed scalable backend architecture, secure authentication workflows, and MySQL/PostgreSQL integrations for enterprise operations.",
      "Spearheaded the Shanmukha App & Portal, building Spring Boot REST APIs and business logic consumed by React Native and Next.js clients.",
      "Resolved complex bugs and optimized API and database performance, improving system reliability, maintainability, and efficiency.",
    ],
  },
  {
    role: "Core Java Developer",
    company: "Friends Union for Energising Lives (FUEL)",
    location: "Pune",
    period: "Jan 2025 – Feb 2025",
    type: "Training",
    points: [
      "Completed Future Skills Core Java training under industry professionals, applying OOP, data structures, algorithms, and problem-solving.",
    ],
  },
  {
    role: "Web Developer Intern",
    company: "Zidio Development",
    location: "Bengaluru",
    period: "Sep 2024 – Oct 2024",
    type: "Internship",
    points: [
      "Designed and implemented user-friendly web interfaces with HTML5, CSS3, and JavaScript, contributing to several key team projects.",
    ],
  },
];

const skills = [
  {
    group: "Programming languages",
    items: ["Go (Golang)", "Java", "Python", "SQL", "JavaScript", "TypeScript", "C++", "C#"],
  },
  {
    group: "Backend & SaaS",
    items: [
      "Spring Boot",
      "Spring Security",
      "Hibernate / JPA",
      "Microservices",
      "RESTful APIs",
      "FastAPI",
      "Multi-tenant SaaS",
      "JWT / RBAC",
      "Redis caching",
    ],
  },
  {
    group: "Databases, cloud & DevOps",
    items: ["MySQL", "PostgreSQL", "Redis", "AWS (EC2, S3)", "Docker", "Kubernetes", "CI/CD", "Git", "GitHub", "Postman"],
  },
  {
    group: "Core CS & practices",
    items: [
      "Data structures & algorithms",
      "OOP",
      "Design patterns",
      "Problem solving",
      "JUnit",
      "Agile / Scrum",
      "Jira",
      "SDLC",
    ],
  },
  { group: "Frontend & mobile", items: ["React.js", "React Native", "Next.js", "HTML5", "CSS3", "Bootstrap"] },
  {
    group: "AI & automation",
    items: ["LLM integration", "OpenAI API", "Google Gemini", "LangChain", "n8n", "Prompt engineering"],
  },
];

const education = [
  {
    degree: "PG-Diploma in Advanced Computing (DAC)",
    institution: "Centre for Development of Advanced Computing (C-DAC), Hyderabad",
    period: "Sep 2025 – Feb 2026",
    score: "65%",
    icon: "terminal",
  },
  {
    degree: "B.E. in Electronics & Telecommunication Engineering",
    institution: "Kavayitri Bahinabai Chaudhari North Maharashtra University, Jalgaon",
    period: "Dec 2022 – Jun 2025",
    score: "CGPA 8.37 / 10",
    icon: "memory",
  },
  {
    degree: "Diploma in Computer Engineering",
    institution: "Maharashtra State Board of Technical Education, Mumbai",
    period: "Aug 2019 – Jun 2022",
    score: "79.26%",
    icon: "computer",
  },
];


/* ── Page ── */

export default function HomePage() {
  const [featured, ...rest] = projects.slice(0, 5);

  return (
    <>
      <JsonLd data={profileJsonLd()} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
        <div className="page relative pt-10 pb-14 sm:pt-14 lg:pt-20 lg:pb-16">
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] xl:items-center">
            <AnimatedSection>
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-accent/30 shrink-0">
                  <Image
                    src={site.photo}
                    alt={`Portrait of ${site.name}`}
                    fill
                    sizes="48px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
                <div>
                  <p className="font-display text-[15px] font-semibold text-ink">{site.name}</p>
                  <p className="flex items-center gap-1.5 text-sm text-ink-subtle">
                    <span className="dot" />
                    Open to opportunities · {site.location}
                  </p>
                </div>
              </div>

              <h1 className="text-3d split-hover mt-8 text-[3.25rem] sm:text-7xl xl:text-[5rem] font-extrabold leading-[0.95] tracking-[-0.045em] text-ink">
                <Split3D text="Software" by="char" />
                <br />
                <Split3D text="Engineer." by="char" start={8} lastClassName="text-accent" />
              </h1>
              <p className="mt-6 max-w-xl font-display text-xl sm:text-2xl font-semibold leading-snug tracking-[-0.015em] text-ink-muted">
                I build multi-tenant SaaS and enterprise backends with <span className="word-3d">Java</span>,{" "}
                <span className="word-3d">Spring Boot</span>, <span className="word-3d">Go</span> and{" "}
                <span className="word-3d">Python</span>.
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-subtle">
                Currently at <span className="word-3d font-semibold">Ravulapati TecHub</span>, working on{" "}
                <span className="word-3d font-semibold">ImpactSuite AI</span>, a SaaS platform for field-force
                automation and analytics.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={site.resume} download={site.resumeFileName} className="btn-primary">
                  <span aria-hidden="true" className="icon text-[18px]">download</span>
                  Download résumé
                </a>
                <Link href="/projects" className="btn-secondary">
                  View projects
                  <span aria-hidden="true" className="icon text-[18px]">arrow_forward</span>
                </Link>
                <div className="flex items-center gap-1 sm:ml-1">
                  {socials.slice(0, 2).map((s) => (
                    <a
                      key={s.key}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="w-11 h-11 rounded-lg flex items-center justify-center text-ink-subtle hover:text-ink hover:bg-panel-2 transition-colors"
                    >
                      <SocialIcon name={s.key} className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={120}>
              <div className="relative mx-auto w-full max-w-[540px]">
                <HeroGlobe className="aspect-square w-full" />
                <p className="pointer-events-none absolute inset-x-0 bottom-1 text-center text-[11px] font-medium tracking-[0.06em] text-ink-subtle">
                  Drag to rotate · my core stack
                </p>
              </div>
            </AnimatedSection>
          </div>

          {/* At a glance */}
          <AnimatedSection delay={160}>
            <dl aria-label="At a glance" className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {snapshot.map((item) => (
                <div key={item.label} data-tilt="8" className="tilt card px-5 py-5">
                  <dt className="lift-sm flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-ink-subtle">
                    <span aria-hidden="true" className="icon text-[16px] text-accent">
                      {item.icon}
                    </span>
                    {item.label}
                  </dt>
                  <dd className="lift text-3d-xs mt-2.5 font-display text-[17px] font-bold leading-snug text-ink">{item.value}</dd>
                  <dd className="lift-sm mt-1 text-sm text-ink-muted">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </AnimatedSection>
        </div>
      </section>

      {/* Experience */}
      <Section id="experience">
        <AnimatedSection>
          <SectionHeading eyebrow="Experience" title="Where I've worked" />
        </AnimatedSection>
        <div className="flex flex-col gap-4">
          {experience.map((job, i) => (
            <AnimatedSection key={job.role} delay={i * 60}>
              <article
                data-tilt="2.5"
                className="tilt card card-sheen grid gap-2 p-6 sm:p-7 md:grid-cols-[180px_minmax(0,1fr)] md:gap-8"
              >
                <div className="text-sm text-ink-subtle md:pt-1">
                  <div className="nums text-[13px] font-semibold text-ink-muted">{job.period}</div>
                  <div className="mt-1">{job.type}</div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-ink">{job.role}</h3>
                  <p className="mt-0.5 text-[15px] text-ink-muted">
                    {job.company} <span className="text-ink-subtle">· {job.location}</span>
                  </p>
                  <ul className="bullets mt-4">
                    {job.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Projects"
            title="Selected work"
            lead="Production and personal projects, from enterprise platforms to AI tools."
            action={
              <Link href="/projects" className="btn-ghost btn-sm -mx-3.5 sm:mx-0 self-start sm:self-auto">
                All {projects.length} projects
                <span aria-hidden="true" className="icon text-[18px]">arrow_forward</span>
              </Link>
            }
          />
        </AnimatedSection>
        <div className="grid gap-5 md:grid-cols-2">
          <AnimatedSection className="md:col-span-2">
            <ProjectCard project={featured} featured />
          </AnimatedSection>
          {rest.map((project, i) => (
            <AnimatedSection key={project.slug} delay={(i % 2) * 80}>
              <ProjectCard project={project} />
            </AnimatedSection>
          ))}
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills">
        <AnimatedSection>
          <SectionHeading eyebrow="Skills" title="Tools I work with" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <div key={s.group} data-tilt="6" className="tilt card p-5">
                <h3 className="lift-sm text-[15px] font-semibold text-ink">{s.group}</h3>
                <div className="lift-sm mt-3 flex flex-wrap gap-1.5">
                  {s.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </Section>

      {/* Education */}
      <Section id="education">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Education"
            title="Academic background"
            action={
              <Link href="/about" className="btn-ghost btn-sm -mx-3.5 sm:mx-0 self-start sm:self-auto">
                Certifications &amp; achievements
                <span aria-hidden="true" className="icon text-[18px]">arrow_forward</span>
              </Link>
            }
          />
          <div className="grid gap-4 md:grid-cols-3">
            {education.map((e) => (
              <div key={e.degree} data-tilt="7" className="tilt card card-sheen flex flex-col p-6">
                <div className="lift-sm flex items-center justify-between gap-3">
                  <span className="icon-tile">
                    <span aria-hidden="true" className="icon text-[22px]">{e.icon}</span>
                  </span>
                  <span className="nums text-[12.5px] font-semibold text-ink-muted">{e.period}</span>
                </div>
                <h3 className="lift mt-5 text-base font-bold leading-snug text-ink">{e.degree}</h3>
                <p className="lift-sm mt-1.5 text-sm leading-relaxed text-ink-muted">{e.institution}</p>
                <div className="lift mt-auto pt-5">
                  <span className="text-3d-gold nums inline-block font-display text-2xl font-extrabold tracking-[-0.02em]">
                    {e.score}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </Section>

      {/* Contact */}
      <Section id="contact" className="lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <AnimatedSection>
            <p className="eyebrow">Contact</p>
            <h2 className="section-title">Let&apos;s work together</h2>
            <p className="section-lead">
              I&apos;m open to full-time roles and interesting projects. Send a message, or reach me directly.
            </p>
            <ul className="mt-8 flex flex-col gap-1">
              {[
                { icon: "mail", label: site.email, href: `mailto:${site.email}` },
                { icon: "call", label: site.phone, href: site.phoneHref },
              ].map((c) => (
                <li key={c.href}>
                  <a
                    href={c.href}
                    className="group -mx-3 flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] text-ink-muted hover:text-ink hover:bg-panel-2 transition-colors"
                  >
                    <span className="w-5 flex justify-center text-ink-subtle group-hover:text-accent">
                      <span aria-hidden="true" className="icon text-[20px]">{c.icon}</span>
                    </span>
                    {c.label}
                  </a>
                </li>
              ))}
              {socials.slice(0, 2).map((s) => (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group -mx-3 flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] text-ink-muted hover:text-ink hover:bg-panel-2 transition-colors"
                  >
                    <span className="w-5 flex justify-center text-ink-subtle group-hover:text-accent">
                      <SocialIcon name={s.key} />
                    </span>
                    {s.handle}
                  </a>
                </li>
              ))}
            </ul>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <div className="plate">
              <ContactForm />
            </div>
          </AnimatedSection>
        </div>
      </Section>
    </>
  );
}
