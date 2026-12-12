import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import TopNavBar from "@/components/TopNavBar";
import SideNavBar from "@/components/SideNavBar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import CursorFollower from "@/components/CursorFollower";
import Scene3D from "@/components/Scene3D";
import TiltManager from "@/components/TiltManager";
import { Analytics } from "@vercel/analytics/next";
import { defaultDescription, defaultTitle } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: defaultTitle,
  description: defaultDescription,
  keywords: [
    "Abhay Garodi",
    "Software Engineer",
    "Backend Developer",
    "SaaS Developer",
    "Java",
    "Spring Boot",
    "Go",
    "Golang",
    "Microservices",
    "AWS",
    "Redis",
    "Python",
    "FastAPI",
    "React Native",
    "Next.js",
    "React",
    "ImpactSuite.AI",
    "Ravulapati TecHub",
    "Portfolio",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  // Defaults for pages without their own; each page sets its own via pageMeta()
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    title: defaultTitle,
    description: defaultDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Montserrat for all text (variable weights), JetBrains Mono for code blocks only */}
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300..900;1,400..700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0b0a09" />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {/* 3D space behind every page */}
          <Scene3D />
          <TiltManager />
          {/* Desktop: fixed sidebar. Mobile/tablet: fixed top bar. */}
          <SideNavBar />
          <TopNavBar />
          <div className="relative z-[1] lg:pl-64 min-h-screen flex flex-col overflow-x-clip">
            <main className="flex-1 pt-16 lg:pt-0">{children}</main>
            <Footer />
          </div>
          <ScrollToTop />
          <CursorFollower />
        </ThemeProvider>
        {/* Page-view analytics; switch on Web Analytics in the Vercel dashboard */}
        <Analytics />
      </body>
    </html>
  );
}