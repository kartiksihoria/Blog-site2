import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Community Matrimony - Find Your Life Partner Within Your Community",
    template: "%s | Community Matrimony",
  },
  description:
    "A trusted matrimonial platform combining community-focused matchmaking with insightful relationship guidance. Privacy-first, verified profiles, and cultural alignment.",
  keywords: [
    "matrimony",
    "matrimonial",
    "marriage",
    "matchmaking",
    "shaadi",
    "community matrimony",
    "verified profiles",
    "arranged marriage",
  ],
  authors: [{ name: "Community Matrimony" }],
  creator: "Community Matrimony",
  publisher: "Community Matrimony",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://communitymatrimony.example.com",
    siteName: "Community Matrimony",
    title: "Community Matrimony - Find Your Life Partner Within Your Community",
    description:
      "A trusted matrimonial platform combining community-focused matchmaking with insightful relationship guidance.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Community Matrimony",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Community Matrimony",
    description:
      "Find your life partner within your community. Verified profiles, privacy-first approach.",
    images: ["/og-image.jpg"],
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col overflow-x-clip pt-16 bg-fixed bg-cover bg-center" style={{ backgroundImage: 'var(--scrolled-bg)' }}>
        <Header />
        {children}
        {/* Lenis Smooth Scroll Initialization */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                if (typeof window === 'undefined') return;

                // Load Lenis from CDN
                var script = document.createElement('script');
                script.src = 'https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/dist/lenis.min.js';
                script.onload = function() {
                  var lenis = new Lenis({
                    lerp: 0.09,
                    smoothWheel: true,
                    touchMultiplier: 2,
                  });

                  function raf(time) {
                    lenis.raf(time);
                    requestAnimationFrame(raf);
                  }
                  requestAnimationFrame(raf);

                  // Expose lenis globally for debugging
                  window.lenis = lenis;
                };
                document.head.appendChild(script);
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}