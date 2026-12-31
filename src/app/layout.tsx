import type { Metadata } from "next";
import { fontDisplay, fontBody, fontMono } from "@/lib/fonts";
import { Providers } from "@/components/providers/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { AIChatProvider } from "@/components/ai/AIChatProvider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://salawudeentimileyin.cv"
  ),
  title: {
    default: "TIMZEE — Graphic Designer & Web Developer in Lagos | Salawudeen Timileyin",
    template: "%s · TIMZEE",
  },
  description:
    "Salawudeen Timileyin Ayomide (TIMZEE), Lagos graphic designer & web developer, founder of Timzee Corp. Flyers, brands and websites that sell.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    siteName: "TIMZEE — Salawudeen Timileyin",
    locale: "en_NG",
    url: "/",
    title: "TIMZEE — Graphic Designer & Web Developer in Lagos",
    description:
      "Salawudeen Timileyin Ayomide (TIMZEE), Lagos graphic designer & web developer, founder of Timzee Corp. Flyers, brands and websites that sell.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "TIMZEE — Graphic Designer & Web Developer in Lagos",
    description:
      "Salawudeen Timileyin Ayomide (TIMZEE), Lagos graphic designer & web developer, founder of Timzee Corp.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-body antialiased">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Salawudeen Timileyin Ayomide", alternateName: ["TIMZEE", "Zee_dev"],
              jobTitle: "Graphic Designer & Web Developer", email: "hello@timzee-corp.cc.cd", worksFor: { "@type": "Organization", name: "Timzee Corp", url: "https://timzee-corp.netlify.app" }, sameAs: ["https://share.google/4QSObGwgGunRN3llb", "https://share.google/Utq1HDeg6E3AzAFCC", "https://timzee-corp.netlify.app", "https://github.com/Timzee00"],
              url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://salawudeentimileyin.cv",
            }),
          }}
        />
        <Providers>
          <CustomCursor />
          <CommandPalette />
          <AIChatProvider>
            <Navbar />
            <main id="top">{children}</main>
            <Footer />
          </AIChatProvider>
        </Providers>
      </body>
    </html>
  );
}
