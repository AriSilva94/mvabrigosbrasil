import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import AppImageProvider from "@/components/providers/AppImageProvider";
import ToastProvider from "@/components/providers/ToastProvider";
import { TourProvider } from "@/components/tour/TourProvider";
import CookieBanner from "@/components/cookies/CookieBanner";
import ConditionalAnalytics from "@/components/cookies/ConditionalAnalytics";
import { ChatWidget } from "@/components/chat-widget";
import { ChatSocketProvider } from "@/modules/chat/ChatSocketProvider";
import ServiceWorkerRegister from "@/components/pwa/ServiceWorkerRegister";
import { NatalTheme } from "@/components/natal-theme";
import { IS_NATAL_THEME } from "@/constants/natal";
import { getSiteUrl } from "@/lib/site-url";
import JsonLd from "@/components/seo/JsonLd";
import { organizationRef, siteDisplayName } from "@/lib/seo";

const siteUrl = getSiteUrl();

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      ...organizationRef,
      name: siteDisplayName,
      url: siteUrl,
      logo: `${siteUrl}/assets/img/logo-medicina-de-abrigos-brasil.svg`,
      sameAs: ["https://instagram.com/mvabrigosbrasil"],
    },
    {
      "@type": "WebSite",
      name: siteDisplayName,
      url: siteUrl,
      inLanguage: "pt-BR",
      publisher: organizationRef,
    },
  ],
};

const poppins = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

const geistSans = localFont({
  variable: "--font-geist-sans",
  display: "swap",
  src: [
    {
      path: "./fonts/geist-sans/Geist-100.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "./fonts/geist-sans/Geist-200.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "./fonts/geist-sans/Geist-300.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/geist-sans/Geist-400.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/geist-sans/Geist-500.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/geist-sans/Geist-600.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/geist-sans/Geist-700.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/geist-sans/Geist-800.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "./fonts/geist-sans/Geist-900.ttf",
      weight: "900",
      style: "normal",
    },
  ],
});

const geistMono = localFont({
  variable: "--font-geist-mono",
  display: "swap",
  src: [
    {
      path: "./fonts/geist-mono/GeistMono-100.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "./fonts/geist-mono/GeistMono-200.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "./fonts/geist-mono/GeistMono-300.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/geist-mono/GeistMono-400.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/geist-mono/GeistMono-500.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/geist-mono/GeistMono-600.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/geist-mono/GeistMono-700.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/geist-mono/GeistMono-800.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "./fonts/geist-mono/GeistMono-900.ttf",
      weight: "900",
      style: "normal",
    },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Medicina de Abrigos Brasil | Mapa de Abrigos de Animais",
    template: "%s | Medicina de Abrigos Brasil",
  },
  description:
    "Plataforma nacional de mapeamento de abrigos de animais, dados populacionais e apoio técnico para quem cuida de cães e gatos.",
  openGraph: {
    type: "website",
    siteName: "Medicina de Abrigos Brasil",
    title: "Medicina de Abrigos Brasil",
    description:
      "Mapa nacional de abrigos, transparência de dados e conteúdos técnicos sobre medicina de abrigos.",
    url: "/",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Medicina de Abrigos Brasil",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Medicina de Abrigos Brasil",
    description:
      "Mapa nacional de abrigos, transparência de dados e conteúdos técnicos sobre medicina de abrigos.",
    images: ["/twitter-image"],
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#108259",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={poppins.variable}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <JsonLd data={siteJsonLd} />
        <AppImageProvider>
          <ToastProvider>
            <TourProvider>
              <Header />
              <main>{children}</main>
              <Footer />
            </TourProvider>
            <ChatSocketProvider>
              <ChatWidget />
            </ChatSocketProvider>
            <ConditionalAnalytics />
            <CookieBanner />
            <ServiceWorkerRegister />
            {IS_NATAL_THEME && <NatalTheme />}
          </ToastProvider>
        </AppImageProvider>
      </body>
    </html>
  );
}
