import type { Metadata } from "next";
import { site, socials } from "@/lib/site";

export const defaultTitle = "Abhay Garodi — Software Engineer | Backend & SaaS | Java, Spring Boot, Go";

export const defaultDescription =
  "Backend-focused Software Engineer building multi-tenant SaaS and enterprise platforms with Java, Spring Boot, microservices and REST APIs, plus Go and Python (FastAPI). Secure authentication (JWT, RBAC), MySQL/PostgreSQL, Redis, Docker, Kubernetes and AWS.";

/**
 * Metadata for one page: title, description, canonical URL and the
 * Open Graph / Twitter fields used for link previews.
 *
 * A page that sets `openGraph` replaces the layout's whole `openGraph`
 * object, so every page builds it here to keep the previews complete.
 * Preview images come from the `opengraph-image` files.
 */
export function pageMeta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      url: path,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

/**
 * Structured data for Google: who Abhay is, where Abhay works and studied,
 * and the profiles on other sites. Rendered once on the home page.
 */
export function profileJsonLd() {
  const personId = `${site.url}/#person`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "en-IN",
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        url: site.url,
        image: `${site.url}${site.photo}`,
        jobTitle: site.role,
        email: `mailto:${site.email}`,
        worksFor: { "@type": "Organization", name: "Ravulapati TecHub Pvt. Ltd." },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          addressCountry: "IN",
        },
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "Centre for Development of Advanced Computing (C-DAC), Hyderabad" },
          { "@type": "CollegeOrUniversity", name: "Kavayitri Bahinabai Chaudhari North Maharashtra University, Jalgaon" },
        ],
        sameAs: socials.map((s) => s.href),
        knowsAbout: [
          "Java",
          "Spring Boot",
          "Go",
          "Microservices",
          "REST APIs",
          "Python",
          "FastAPI",
          "PostgreSQL",
          "MySQL",
          "Redis",
          "AWS",
          "Docker",
          "Kubernetes",
        ],
      },
    ],
  };
}
