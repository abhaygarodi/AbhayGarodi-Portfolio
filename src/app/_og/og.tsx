import { site } from "@/lib/site";

/*
 * Shared pieces for the generated link-preview images and the Apple icon.
 * Colours match the site's dark theme (see --canvas, --accent, --gold-hi
 * in globals.css). The `_og` folder is private: Next.js doesn't route it.
 *
 * The image routes run on the edge runtime: Next 14's Node.js image
 * renderer can't find its own files on Windows, so `next build` fails there.
 * Files are therefore loaded with fetch(new URL(..., import.meta.url)),
 * which Next bundles at build time; the paths must stay string literals.
 */

export const OG_SIZE = { width: 1200, height: 630 };

export const colors = {
  canvas: "#0b0a09",
  panel: "#141210",
  gold: "#d4af6a",
  goldHi: "#f3dfae",
  ivory: "#f5efe4",
  muted: "#a39c90",
  line: "rgba(212, 175, 106, 0.35)",
};

export const siteHost = new URL(site.url).host;

const asset = (url: URL) => fetch(url).then((res) => res.arrayBuffer());

/** Montserrat 600 and 800 (WOFF; the image renderer can't read WOFF2). */
export async function loadFonts() {
  const [semibold, extrabold] = await Promise.all([
    asset(new URL("./montserrat-latin-600-normal.woff", import.meta.url)),
    asset(new URL("./montserrat-latin-800-normal.woff", import.meta.url)),
  ]);
  return [
    { name: "Montserrat", data: semibold, weight: 600 as const, style: "normal" as const },
    { name: "Montserrat", data: extrabold, weight: 800 as const, style: "normal" as const },
  ];
}

/** The portrait (same file as site.photo), for <img> inside an ImageResponse. */
export function loadPortrait() {
  return asset(new URL("../../../public/images/abhay-garodi.jpg", import.meta.url));
}

/** Gold "AG" monogram tile. */
export function Monogram({ size = 56 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: size * 0.24,
        border: `2px solid ${colors.line}`,
        background: colors.panel,
        color: colors.goldHi,
        fontSize: size * 0.42,
        fontWeight: 800,
        letterSpacing: -1,
      }}
    >
      AG
    </div>
  );
}

/** Warm black card with a gold glow and an inset hairline frame. */
export function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: colors.canvas,
        backgroundImage:
          "radial-gradient(circle at 88% 12%, rgba(212,175,106,0.24), rgba(212,175,106,0) 55%), radial-gradient(circle at 0% 100%, rgba(212,175,106,0.10), rgba(212,175,106,0) 45%)",
        fontFamily: "Montserrat",
        color: colors.ivory,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 24,
          left: 24,
          right: 24,
          bottom: 24,
          display: "flex",
          borderRadius: 28,
          border: `1.5px solid ${colors.line}`,
        }}
      />
      <div style={{ display: "flex", flex: 1, padding: "64px 72px", position: "relative" }}>{children}</div>
    </div>
  );
}

export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        padding: "8px 16px",
        borderRadius: 999,
        border: `1.5px solid ${colors.line}`,
        background: "rgba(212,175,106,0.08)",
        color: colors.ivory,
        fontSize: 21,
        fontWeight: 600,
      }}
    >
      {children}
    </div>
  );
}
