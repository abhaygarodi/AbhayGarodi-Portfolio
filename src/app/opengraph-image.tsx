import { ImageResponse } from "next/og";
import { Chip, colors, Frame, loadFonts, loadPortrait, Monogram, OG_SIZE, siteHost } from "./_og/og";
import { site } from "@/lib/site";

// Link preview for the site (LinkedIn, WhatsApp, Slack, X…)
export const runtime = "edge";
export const alt = `${site.name}, ${site.role}: Backend & SaaS with Java, Spring Boot and Go`;
export const size = OG_SIZE;
export const contentType = "image/png";

const stack = ["Java", "Spring Boot", "Go", "Microservices", "AWS"];

export default async function Image() {
  const [fonts, photo] = await Promise.all([loadFonts(), loadPortrait()]);

  return new ImageResponse(
    (
      <Frame>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Monogram />
            <div style={{ display: "flex", fontSize: 20, fontWeight: 800, letterSpacing: 5, color: colors.gold }}>
              PORTFOLIO
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 84, fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>
              {site.name}
            </div>
            <div
              style={{ display: "flex", marginTop: 18, fontSize: 31, fontWeight: 600, color: colors.goldHi, letterSpacing: -0.3 }}
            >
              {`${site.role} · Backend & SaaS`}
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 34 }}>
              {stack.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 21, fontWeight: 600, color: colors.muted }}>
            <div style={{ display: "flex", width: 10, height: 10, borderRadius: 999, background: "#4ade80" }} />
            {`Open to opportunities · ${site.location}`}
          </div>
        </div>

        <div
          style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26, marginLeft: 24 }}
        >
          <div
            style={{
              display: "flex",
              width: 300,
              height: 300,
              borderRadius: 999,
              padding: 8,
              background: `linear-gradient(160deg, ${colors.goldHi}, ${colors.gold} 55%, #8a6a2c)`,
              boxShadow: "0 0 80px rgba(212,175,106,0.35)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              // The renderer accepts the image bytes directly
              src={photo as unknown as string}
              alt=""
              width={284}
              height={284}
              style={{ borderRadius: 999, objectFit: "cover", objectPosition: "top" }}
            />
          </div>
          <div style={{ display: "flex", fontSize: 20, fontWeight: 600, color: colors.muted }}>{siteHost}</div>
        </div>
      </Frame>
    ),
    { ...size, fonts },
  );
}
