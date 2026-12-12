import { ImageResponse } from "next/og";
import { colors, loadFonts } from "./_og/og";

// Home-screen icon for iPhone and iPad (iOS rounds the corners itself)
export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const fonts = await loadFonts();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: colors.canvas,
          backgroundImage: "radial-gradient(circle at 70% 20%, rgba(212,175,106,0.28), rgba(212,175,106,0) 60%)",
          color: colors.goldHi,
          fontFamily: "Montserrat",
          fontSize: 82,
          fontWeight: 800,
          letterSpacing: -4,
        }}
      >
        AG
      </div>
    ),
    { ...size, fonts },
  );
}
