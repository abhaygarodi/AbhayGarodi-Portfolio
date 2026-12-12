import { ImageResponse } from "next/og";
import { Chip, colors, Frame, loadFonts, Monogram, OG_SIZE, siteHost } from "../../_og/og";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

// Link preview for each project page
export const runtime = "edge";
export const alt = "Project by Abhay Garodi";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  const fonts = await loadFonts();
  const title = project?.title ?? site.name;
  const subtitle = project?.subtitle ?? `${site.role} · Backend & SaaS`;
  const tags = (project?.techTags ?? project?.tags ?? []).slice(0, 5);
  const kind = project?.caseStudy ? "CASE STUDY" : "PROJECT";

  return new ImageResponse(
    (
      <Frame>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", fontSize: 20, fontWeight: 800, letterSpacing: 5, color: colors.gold }}>
              {kind}
            </div>
            {project && (
              <div style={{ display: "flex", fontSize: 20, fontWeight: 600, color: colors.muted }}>
                {`${project.status} · ${project.period}`}
              </div>
            )}
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: title.length > 24 ? 70 : 82,
                fontWeight: 800,
                letterSpacing: -2.5,
                lineHeight: 1.02,
                maxWidth: 1000,
              }}
            >
              {title}
            </div>
            <div
              style={{ display: "flex", marginTop: 18, fontSize: 32, fontWeight: 600, color: colors.goldHi, maxWidth: 1000 }}
            >
              {subtitle}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 32 }}>
              {tags.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <Monogram size={48} />
              <div style={{ display: "flex", fontSize: 22, fontWeight: 600 }}>{`${site.name} · ${site.role}`}</div>
            </div>
            <div style={{ display: "flex", fontSize: 20, fontWeight: 600, color: colors.muted }}>{siteHost}</div>
          </div>
        </div>
      </Frame>
    ),
    { ...size, fonts },
  );
}
