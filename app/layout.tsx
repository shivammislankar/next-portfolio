import type { Metadata, Viewport } from "next";
import type { PropsWithChildren } from "react";

import { siteConfig, siteUrl } from "@/config";

export const viewport: Viewport = {
  themeColor: "#2440f0",
  colorScheme: "light",
};

export const metadata: Metadata = siteConfig;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shivam Mislankar",
  url: siteUrl,
  jobTitle: "Associate PMO",
  worksFor: { "@type": "Organization", name: "Anunta Tech" },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Jain College of Engineering and Research, Belagavi",
  },
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
  sameAs: [
    "https://www.linkedin.com/in/shivam-mislankar/",
    "https://github.com/shivammislankar",
  ],
  knowsAbout: ["Project coordination", "Jira", "Java", "Spring Boot", "React"],
};

const RootLayout = ({ children }: Readonly<PropsWithChildren>) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {/* The board only gets its long scroll once script is running. */}
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} />
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
