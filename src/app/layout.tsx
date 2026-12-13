import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://byirul-deck.vercel.app";

// Font files live in the repo so the build never depends on Google Fonts.
const fraunces = localFont({
  variable: "--font-fraunces",
  src: "./fonts/fraunces.woff2",
  weight: "100 900",
  adjustFontFallback: "Times New Roman",
});

const instrumentSans = localFont({
  variable: "--font-instrument-sans",
  src: "./fonts/instrument-sans.woff2",
  weight: "400 600",
});

const jetbrainsMono = localFont({
  variable: "--font-jetbrains-mono",
  src: "./fonts/jetbrains-mono.woff2",
  weight: "400 500",
  preload: false, // only used below the fold
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)",  color: "#0C0C0B" },
    { media: "(prefers-color-scheme: light)", color: "#F5F4F0" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default:  "Khoirul Husein — Full-Stack Developer",
    template: "%s | Khoirul Husein",
  },
  description:
    "Full-stack developer based in Bekasi, Indonesia. Building and maintaining web platforms at Universitas Pancasila, from public websites to internal systems. Open to the right opportunity.",

  keywords: [
    "Khoirul Husein",
    "Full-Stack Developer",
    "Laravel Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Bekasi",
    "Indonesia",
    "Universitas Pancasila",
    "Web Developer",
    "UI Developer",
    "Portfolio",
  ],

  authors:  [{ name: "Khoirul Husein", url: BASE_URL }],
  creator:  "Khoirul Husein",
  publisher:"Khoirul Husein",

  robots: {
    index:          true,
    follow:         true,
    googleBot: {
      index:             true,
      follow:            true,
      "max-image-preview": "large",
      "max-snippet":       -1,
    },
  },

  alternates: {
    canonical: BASE_URL,
  },

  openGraph: {
    type:        "website",
    locale:      "en_US",
    url:         BASE_URL,
    siteName:    "Khoirul Husein — Portfolio",
    title:       "Khoirul Husein — Full-Stack Developer",
    description: "Full-stack developer based in Bekasi, Indonesia. Building and maintaining web platforms at Universitas Pancasila, from public websites to internal systems.",
    images: [
      {
        url:    "/actionItem/irul.webp",
        width:  1200,
        height: 630,
        alt:    "Khoirul Husein — Full-Stack Developer",
      },
    ],
  },

  twitter: {
    card:        "summary_large_image",
    title:       "Khoirul Husein — Full-Stack Developer",
    description: "Full-stack developer based in Bekasi, Indonesia. Building and maintaining web platforms at Universitas Pancasila, from public websites to internal systems.",
    images:      ["/actionItem/irul.webp"],
    creator:     "@khoirulhusein",
  },

  icons: {
    icon:  "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Khoirul Husein",
              url: BASE_URL,
              image: `${BASE_URL}/actionItem/irul.webp`,
              jobTitle: "Full-Stack Developer",
              worksFor: {
                "@type": "Organization",
                name: "Universitas Pancasila",
                url: "https://univpancasila.ac.id",
              },
              address: {
                "@type": "PostalAddress",
                addressLocality: "Bekasi",
                addressCountry: "ID",
              },
              sameAs: [
                "https://github.com/KhoirulHusein",
                "https://www.linkedin.com/in/khoirul-husein/",
              ],
              knowsAbout: [
                "React", "Next.js", "TypeScript", "Tailwind CSS",
                "Frontend Architecture", "Enterprise Dashboard", "UI/UX",
              ],
              email: "irul.career@gmail.com",
            }),
          }}
        />
      </head>
      <body
        className={`${fraunces.variable} ${instrumentSans.variable} ${jetbrainsMono.variable} antialiased`}
        cz-shortcut-listen="true"
      >
        <ThemeProvider attribute="class" defaultTheme="dark" disableTransitionOnChange>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
