import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { profile, skills } from "@/lib/data";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const body = Plus_Jakarta_Sans({ variable: "--font-body", subsets: ["latin"] });
const display = Space_Grotesk({ variable: "--font-title", subsets: ["latin"] });

// shown in the browser tab and as the Google result headline
const tabTitle = "MT Software Engineer";
// shown when the link is shared
const shareTitle = `${profile.name} | ${profile.headline}`;
const description =
  "Mohamed Taha is a front-end developer in Cairo building fast React and Next.js interfaces, with an embedded systems and C background.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: tabTitle,
  description,
  authors: [{ name: profile.fullName }],
  keywords: ["Mohamed Taha", "Front-End Developer", "React Developer", "Next.js", "Embedded Systems", "Cairo", "Egypt"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: profile.name, title: shareTitle, description, locale: "en_US" },
  twitter: { card: "summary_large_image", title: shareTitle, description },
};

export const viewport: Viewport = { themeColor: "#100f0e", colorScheme: "dark" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  alternateName: [profile.name, "محمد طه"],
  jobTitle: ["Software Engineer", profile.role],
  url: SITE_URL,
  image: `${SITE_URL}/me.webp`,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
  alumniOf: "Modern Academy",
  knowsAbout: skills.flatMap((s) => s.items),
  sameAs: [profile.github, profile.linkedin, profile.facebook],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`} data-scroll-behavior="smooth">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
