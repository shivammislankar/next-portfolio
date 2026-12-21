import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { PropsWithChildren } from "react";

import { siteConfig, siteUrl } from "@/config";

import { ThemeProvider } from "./provider";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: "#000319",
  colorScheme: "dark",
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
    <html lang="en">
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;
