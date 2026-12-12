import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import SocialIcon from "@/components/SocialIcon";
import Split3D from "@/components/Split3D";
import { Section, SectionHeading } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { site, socials } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "About — Abhay Garodi",
  description:
    "Experience, education, skills, certifications and achievements of Abhay Garodi, Software Engineer at Ravulapati TecHub.",
  path: "/about",
});

/* ── Content ── */

const experience = [
  {
    period: "Mar 2026 – Present",
    type: "Full-time",
    title: "Junior Software Engineer",
    org: "Ravulapati TecHub Pvt. Ltd., Hyderabad",
    note: "Building ImpactSuite AI",
    description:
      "Contributing to ImpactSuite AI, a multi-tenant SaaS platform for field-force automation and analytics, integrating Spring Boot microservices. Designed scalable backend architecture, secure authentication workflows, and MySQL/PostgreSQL integrations for enterprise operations. Spearheaded the Shanmukha App & Portal, building Spring Boot REST APIs and business logic consumed by React Native and Next.js clients. Resolved complex bugs and optimized API and database performance, improving system reliability, maintainability, and efficiency.",
  },
  {
    period: "Jan 2025 – Feb 2025",
    type: "Training",
    title: "Core Java Developer",
    org: "Friends Union for Energising Lives (FUEL), Pune",
    description:
      "Completed Future Skills Core Java training under industry professionals, applying OOP, data structures, algorithms, and problem-solving.",
  },
  {
    period: "Sep 2024 – Oct 2024",
    type: "Internship",
    title: "Web Developer Intern",
    org: "Zidio Development, Bengaluru",
    description:
      "Designed and implemented user-friendly web interfaces with HTML5, CSS3, and JavaScript, contributing to several key team projects.",
  },
];

const education = [
  {
    period: "Sep 2025 – Feb 2026",
    title: "PG-Diploma in Advanced Computing (DAC)",
    org: "Centre for Development of Advanced Computing (C-DAC), Hyderabad",
    score: "65%",
    description: "Post Graduate Diploma focusing on advanced software development, enterprise frameworks, and architecture.",
  },
  {
    period: "Dec 2022 – Jun 2025",
    title: "B.E. in Electronics & Telecommunication Engineering",
    org: "SSBT's College of Engineering & Technology, Bambhori (KBC NMU, Jalgaon)",
    score: "CGPA 8.37 / 10 · First Class with Distinction",
    description: "Focused on signal processing, digital electronics, and communication protocols.",
  },
  {
    period: "Aug 2019 – Jun 2022",
    title: "Diploma in Computer Engineering",
    org: "Government Polytechnic, Jalna (MSBTE, Mumbai)",
    score: "79.26% · First Class with Distinction",
    description: "Foundational computer engineering training covering data structures, OS, databases, and core OOP principles.",
  },
];

const techCategories = [
  {
    title: "Programming languages",
    items: ["Go (Golang)", "Java", "Python", "SQL", "JavaScript", "TypeScript", "C++", "C#", "C", "PHP", "Shell scripting"],
  },
  {
    title: "Backend & SaaS",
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
      "JDBC",
      "Laravel",
      "Servlets / JSP",
    ],
  },
  {
    title: "Databases, cloud & DevOps",
    items: [
      "MySQL",
      "PostgreSQL",
      "Redis",
      "MongoDB",
      "AWS (EC2, S3)",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "Git",
      "GitHub",
      "Maven",
      "Postman",
      "Linux",
    ],
  },
  {
    title: "Core CS & practices",
    items: [
      "Data structures & algorithms",
      "OOP",
      "Design patterns",
      "Problem solving",
      "JUnit",
      "Agile / Scrum",
      "Jira",
      "SDLC",
      "UML",
    ],
  },
  { title: "Frontend & mobile", items: ["React.js", "React Native", "Next.js", "HTML5", "CSS3", "Bootstrap", "jQuery"] },
  {
    title: "AI & automation",
    items: ["LLM integration", "OpenAI API", "Google Gemini", "LangChain", "n8n", "Prompt engineering"],
  },
];

const certifications: { title: string; org: string; href?: string }[] = [
  { title: "Introduction to Claude Cowork", org: "Anthropic", href: "/introduction-to-claude-cowork.pdf" },
  { title: "Claude 101", org: "Anthropic" },
  { title: "Mastering Java + Spring Boot: REST APIs and Microservices", org: "Udemy / ZK Tutorials" },
  { title: "SQL (Advanced)", org: "HackerRank" },
  { title: "AWS Certified Cloud Practitioner Prep", org: "LinkedIn Learning" },
  { title: "React.js: Using TypeScript", org: "LinkedIn Learning" },
  { title: "EF SET English Certificate (B2 Upper Intermediate)", org: "EF Standard English Test" },
  { title: "Prompt Engineering for Everyone", org: "Cognitive Class" },
  { title: "Tailwind CSS 3 Essential Training", org: "LinkedIn Learning" },
  { title: "Cisco CCNA (200-301) Cert Prep", org: "LinkedIn Learning" },
  { title: "What Is Generative AI?", org: "LinkedIn Learning" },
  { title: "Learning Java 11", org: "LinkedIn Learning" },
  { title: "Tata Imagination Challenge 2024 — Student Track", org: "Tata Group" },
];

const achievements = [
  { title: "Inter-College Coding Marathon — 2nd place", desc: "Won second place in an inter-college coding marathon.", icon: "emoji_events" },
  { title: "Smart India Hackathon finalist", desc: "Finalist at SSBT College; contributed to an innovative full-stack solution.", icon: "military_tech" },
  { title: "Tata Imagination Challenge 2024", desc: "Participated in the Student Track organized by Tata Group.", icon: "star" },
  { title: "Workshop conductor", desc: "Conducted academic workshops on Arduino, Python, and Web Development for fellow students.", icon: "school" },
  { title: "Active GitHub contributor", desc: "22 repositories with consistent contributions to open-source and personal projects.", icon: "commit" },
  { title: "First Class with Distinction", desc: "Earned in both the B.E. and Diploma programs.", icon: "workspace_premium" },
];

const activities = [
  "Coordinated and managed all activities of the Milestone Event 2024 during a hackathon.",
  "Mentored junior students on Java fundamentals and project development best practices.",
  "Conducted workshops on Arduino, Python, and Web Development for college students.",
  "Completed a 5-day Soft Skills Training program by Rubicon.",
  "Actively participated in college technical fests and coding competitions.",
];

const languages = [
  { name: "English", level: "Professional" },
  { name: "Hindi", level: "Native" },
  { name: "Marathi", level: "Native" },
];

/* ── Page ── */

function Timeline({
  items,
}: {
  items: { period: string; title: string; org: string; description: string; type?: string; note?: string; score?: string }[];
}) {
  return (
    <div className="flex flex-col gap-4">
      {items.map((item, i) => (
        <AnimatedSection key={item.title} delay={i * 60}>
          <article
            data-tilt="2.5"
            className="tilt card card-sheen grid gap-2 p-6 sm:p-7 md:grid-cols-[180px_minmax(0,1fr)] md:gap-8"
          >
            <div className="text-sm text-ink-subtle md:pt-1">
              <div className="nums text-[13px] font-semibold text-ink-muted">{item.period}</div>
              {item.type && <div className="mt-1">{item.type}</div>}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-0.5 text-[15px] text-ink-muted">{item.org}</p>
              {item.note && (
                <p className="mt-3">
                  <span className="badge-gold">
                    <span aria-hidden="true" className="icon text-[16px]">rocket_launch</span>
                    {item.note}
                  </span>
                </p>
              )}
              {item.score && (
                <p className="mt-2">
                  <span className="text-3d-gold nums inline-block font-display text-lg font-extrabold">{item.score}</span>
                </p>
              )}
              <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{item.description}</p>
            </div>
          </article>
        </AnimatedSection>
      ))}
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      {/* Intro */}
      <section className="page pt-12 pb-16 sm:pt-16 lg:pt-24 lg:pb-20">
        <AnimatedSection>
          <div className="grid gap-10 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12 md:items-start">
            <div className="plate w-40 md:w-full">
              <div data-tilt="8" className="tilt rounded-xl">
                <div className="relative h-48 md:h-[270px] rounded-xl overflow-hidden border border-line bg-panel-2">
                  <Image
                    src={site.photo}
                    alt={`Portrait of ${site.name}`}
                    fill
                    sizes="(min-width: 768px) 220px, 160px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </div>
            </div>
            <div>
              <p className="eyebrow">About</p>
              <h1 className="text-3d-sm mt-3 text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] text-ink">
                <Split3D text="Hi, I'm Abhay." />
              </h1>
              <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-ink-muted max-w-2xl">
                <p>
                  I&apos;m a backend-focused Software Engineer at{" "}
                  <span className="word-3d font-semibold">Ravulapati TecHub</span> in Hyderabad, building{" "}
                  <span className="word-3d font-semibold">ImpactSuite AI</span>, a multi-tenant SaaS platform. I
                  design scalable backend architecture, secure authentication (JWT, RBAC) and MySQL/PostgreSQL data
                  layers tuned for performance.
                </p>
                <p>
                  I work with <span className="word-3d font-semibold">Java</span> and{" "}
                  <span className="word-3d font-semibold">Spring Boot</span>,{" "}
                  <span className="word-3d font-semibold">Go</span>,{" "}
                  <span className="word-3d font-semibold">Python</span> and{" "}
                  <span className="word-3d font-semibold">FastAPI</span>, with Redis, Docker, Kubernetes and{" "}
                  <span className="word-3d font-semibold">AWS</span> for cloud-native delivery, and React Native and
                  Next.js on the client side. I hold a PG-Diploma in Advanced Computing from C-DAC and a B.E. in
                  Electronics &amp; Telecommunication.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-subtle">
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden="true" className="icon text-[18px]">location_on</span>
                  {site.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <SocialIcon name="linkedin" className="w-4 h-4" />
                  1,400+ followers · 500+ connections
                </span>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={site.resume} download={site.resumeFileName} className="btn-primary">
                  <span aria-hidden="true" className="icon text-[18px]">download</span>
                  Download résumé
                </a>
                <Link href="/#contact" className="btn-secondary">
                  Get in touch
                </Link>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      <Section id="experience">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Experience"
            title="Work history"
            action={
              <Link href="/projects" className="btn-ghost btn-sm -mx-3.5 sm:mx-0 self-start sm:self-auto">
                See projects
                <span aria-hidden="true" className="icon text-[18px]">arrow_forward</span>
              </Link>
            }
          />
        </AnimatedSection>
        <Timeline items={experience} />
      </Section>

      <Section id="education">
        <AnimatedSection>
          <SectionHeading eyebrow="Education" title="Academic background" />
        </AnimatedSection>
        <Timeline items={education} />
      </Section>

      <Section id="skills">
        <AnimatedSection>
          <SectionHeading eyebrow="Skills" title="Technical stack" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {techCategories.map((cat) => (
              <div key={cat.title} data-tilt="6" className="tilt card p-5">
                <h3 className="lift-sm text-[15px] font-semibold text-ink">{cat.title}</h3>
                <div className="lift-sm mt-3 flex flex-wrap gap-1.5">
                  {cat.items.map((item) => (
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

      <Section id="certifications">
        <AnimatedSection>
          <SectionHeading eyebrow="Certifications" title="Courses and credentials" />
          <ul className="grid gap-3 sm:grid-cols-2">
            {certifications.map((cert) => {
              const body = (
                <>
                  <span aria-hidden="true" className="icon text-[20px] text-ink-subtle mt-0.5">workspace_premium</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-medium text-ink leading-snug">{cert.title}</p>
                    <p className="mt-0.5 text-sm text-ink-subtle">{cert.org}</p>
                  </div>
                </>
              );
              return (
                <li key={cert.title} data-tilt="5" className="tilt card">
                  {cert.href ? (
                    <a
                      href={cert.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full items-start gap-3 rounded-xl px-5 py-4 hover:bg-panel-2 transition-colors"
                    >
                      {body}
                      <span aria-hidden="true" className="icon text-[18px] text-ink-subtle group-hover:text-accent mt-0.5">
                        open_in_new
                      </span>
                    </a>
                  ) : (
                    <div className="flex h-full items-start gap-3 px-5 py-4">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </AnimatedSection>
      </Section>

      <Section id="achievements">
        <AnimatedSection>
          <SectionHeading eyebrow="Achievements" title="Highlights" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((a) => (
              <li key={a.title} data-tilt="8" className="tilt card p-5">
                <span aria-hidden="true" className="lift icon block w-fit text-[26px] text-accent">{a.icon}</span>
                <h3 className="lift-sm mt-3 text-[15px] font-semibold text-ink">{a.title}</h3>
                <p className="lift-sm mt-1 text-sm leading-relaxed text-ink-muted">{a.desc}</p>
              </li>
            ))}
          </ul>
        </AnimatedSection>
      </Section>

      <Section id="more">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-14">
          <AnimatedSection>
            <SectionHeading eyebrow="Leadership" title="Beyond code" />
            <ul className="bullets">
              {activities.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <h3 className="mt-10 text-sm font-medium text-ink">Languages</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {languages.map((l) => (
                <li key={l.name} className="pill">
                  <span className="text-ink">{l.name}</span>
                  <span className="text-ink-subtle">{l.level}</span>
                </li>
              ))}
            </ul>
          </AnimatedSection>

          <AnimatedSection delay={80}>
            <SectionHeading eyebrow="Profiles" title="Find me online" />
            <ul data-tilt="3" className="tilt card divide-y divide-line">
              {socials.map((s) => (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 px-5 py-4 hover:bg-panel-2 transition-colors"
                  >
                    <span className="w-9 h-9 rounded-lg border border-line flex items-center justify-center text-ink-muted group-hover:text-ink">
                      <SocialIcon name={s.key} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[15px] font-medium text-ink">{s.label}</p>
                      <p className="text-sm text-ink-subtle truncate">{s.note}</p>
                    </div>
                    <span aria-hidden="true" className="icon text-[18px] text-ink-subtle group-hover:text-ink transition-transform group-hover:translate-x-0.5">
                      arrow_outward
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </Section>
    </>
  );
}
