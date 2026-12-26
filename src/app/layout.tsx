import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import {
  INSTAGRAM_URL,
  SITE_URL,
  WHATSAPP_E164,
  faqs,
} from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const siteUrl = SITE_URL;

const siteTitle = "Esquadrias de alumínio sob medida em Campinas | BUENO";
const siteDescription =
  "Esquadrias de alumínio sob medida em Campinas: janelas, portas, fachadas, guarda-corpos e divisórias. Projeto, fabricação e instalação. 350+ obras entregues.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | BUENO Esquadrias",
  },
  description: siteDescription,
  applicationName: "BUENO Esquadrias",
  keywords: [
    "esquadrias de alumínio",
    "esquadrias de alumínio Campinas",
    "esquadrias sob medida",
    "esquadrias Campinas e região",
    "janelas de alumínio",
    "portas de alumínio",
    "fachada pele de vidro",
    "guarda-corpo de vidro",
    "divisórias de vidro",
    "serralheria Campinas",
    "BUENO Esquadrias",
    "BUENO Serralheria",
  ],
  authors: [{ name: "BUENO Esquadrias", url: siteUrl }],
  creator: "BUENO Esquadrias",
  publisher: "BUENO Esquadrias",
  category: "business",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "BUENO Esquadrias",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/images/hero.jpg",
        width: 2400,
        height: 1400,
        alt: "Casa contemporânea com grandes esquadrias de alumínio e vidro ao entardecer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/images/hero.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
      "@id": `${siteUrl}/#business`,
      name: "BUENO Esquadrias de Alumínio",
      alternateName: ["BUENO Serralheria", "BUENO Esquadrias"],
      slogan: "Esquadrias que somem na arquitetura.",
      description:
        "Projeto, fabricação e instalação de esquadrias de alumínio sob medida em Campinas e região. Janelas, portas, fachadas, guarda-corpos e divisórias.",
      url: siteUrl,
      logo: `${siteUrl}/images/brand/bueno-logo.png`,
      image: `${siteUrl}/images/hero.jpg`,
      telephone: WHATSAPP_E164,
      sameAs: [INSTAGRAM_URL],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Campinas",
        addressRegion: "SP",
        addressCountry: "BR",
      },
      areaServed: [
        { "@type": "City", name: "Campinas" },
        {
          "@type": "AdministrativeArea",
          name: "Região Metropolitana de Campinas",
        },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: WHATSAPP_E164,
        contactType: "sales",
        availableLanguage: ["Portuguese"],
      },
      knowsAbout: [
        "Esquadrias de alumínio",
        "Janelas e portas de alumínio",
        "Fachadas e pele de vidro",
        "Guarda-corpos de vidro",
        "Divisórias de vidro",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Esquadrias de alumínio sob medida",
        itemListElement: [
          "Janelas e portas de alumínio sob medida",
          "Fachadas e pele de vidro",
          "Guarda-corpos e escadas",
          "Divisórias de vidro",
          "Esquadrias de alumínio prontas, em medidas padrão",
        ].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${manrope.variable} ${instrument.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{if(window.matchMedia('(prefers-reduced-motion: no-preference)').matches){document.documentElement.setAttribute('data-reveal','on')}}catch(e){}})();",
          }}
        />
      </head>
      <body>
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
