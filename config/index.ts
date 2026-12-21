import type { Metadata } from "next";

export const links = {
  sourceCode: "https://github.com/shivammislankar",
  ownerName: "Shivam Mislankar",
  ownerEmail: "shivmislankar2002@gmail.com",
} as const;

export const siteUrl = "https://shivammislankar.dpdns.org";

export const siteConfig: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Shivam Mislankar | Associate PMO and Java Fullstack Developer",
  description:
    "Shivam Mislankar is an Associate PMO at Anunta Tech in Bengaluru with a Java, Spring Boot and React background. See his projects, experience, skills and certifications.",
  keywords: [
    "Shivam Mislankar",
    "Shivam Mislankar portfolio",
    "Shivam Mislankar PMO",
    "Shivam Mislankar Anunta",
    "Associate PMO",
    "Project coordinator",
    "Java developer",
    "Spring Boot",
    "React",
    "Bengaluru",
    "Belagavi",
  ],
  authors: [{ name: "Shivam Mislankar", url: siteUrl }],
  creator: "Shivam Mislankar",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    url: siteUrl,
    siteName: "Shivam Mislankar",
    title: "Shivam Mislankar | Associate PMO and Java Fullstack Developer",
    description:
      "Portfolio of Shivam Mislankar: projects, experience, skills and certifications.",
    firstName: "Shivam",
    lastName: "Mislankar",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Shivam Mislankar, Associate PMO and Java Fullstack Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
    title: "Shivam Mislankar | Associate PMO and Java Fullstack Developer",
    description:
      "Portfolio of Shivam Mislankar: projects, experience, skills and certifications.",
  },
};
