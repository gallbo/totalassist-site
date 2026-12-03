import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { Toaster } from "sonner";
import "./globals.css";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://totalclaimassist.com";

const GTM_ID = "GTM-TTTBMGKW";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Total Assist — Aliado estratégico en gestión de siniestros",
    template: "%s | Total Assist",
  },
  description:
    "Total Assist gestiona las reclamaciones de seguro de tus clientes en tu nombre. Más de 27 años respaldando a agentes de seguros en México.",
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  generator: siteConfig.name,
  keywords: [
    "Total Assist",
    "Total Claim Assist",
    "claim assist",
    "claim assist seguros",
    "gestión de siniestros",
    "reclamaciones de seguros",
    "agentes de seguros México",
    "consultoría de siniestros",
    "indemnización",
    "broker de seguros",
  ],
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "/",
    siteName: siteConfig.name,
    title: "Total Assist — Aliado estratégico en gestión de siniestros",
    description:
      "Total Assist gestiona las reclamaciones de seguro de tus clientes en tu nombre. Más de 27 años respaldando a agentes de seguros en México.",
    images: [
      {
        url: "/brand/og-image-v3.png",
        width: 1200,
        height: 630,
        alt: "Total Assist — Aliado estratégico en gestión de siniestros",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Total Assist — Aliado estratégico en gestión de siniestros",
    description:
      "Gestionamos las reclamaciones de seguro de tus clientes. +27 años respaldando agentes de seguros en México.",
    images: ["/brand/og-image-v3.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0F1F3C" },
    { media: "(prefers-color-scheme: dark)", color: "#0F1F3C" },
  ],
  colorScheme: "light",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  name: siteConfig.name,
  alternateName: "Total Claim Assist",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/totalassist-full-v3.png`,
  description:
    "Total Assist gestiona las reclamaciones de seguro de tus clientes en tu nombre. Más de 27 años respaldando a agentes de seguros en México.",
  email: siteConfig.email,
  telephone: `+${siteConfig.phoneRaw}`,
  areaServed: "MX",
  sameAs: [
    "https://www.facebook.com/totalassistmx",
    "https://www.instagram.com/totalassistmx",
    "https://www.youtube.com/@Totalclaimassist",
    "https://mx.linkedin.com/company/total-assist",
    siteConfig.whatsappUrl,
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: `+${siteConfig.phoneRaw}`,
      contactType: "customer service",
      areaServed: "MX",
      availableLanguage: ["Spanish"],
    },
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  alternateName: "Total Claim Assist",
  url: SITE_URL,
  inLanguage: "es-MX",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-MX"
      className={cn("h-full antialiased", inter.variable, "font-sans")}
    >
      <head>
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      </head>
      <body className="flex min-h-full flex-col bg-white">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {children}
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
