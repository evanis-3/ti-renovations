import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ti Renovations / protection incendie",
  description:
    "Spécialiste expérimenté en pose de protections incendie, compartimentage coupe-feu et peinture intumescente à Saint-Prex et partout dans le canton de Vaud. Un interlocuteur dédié, sans sous-traitance.",
  metadataBase: new URL("https://ti-renovations.vercel.app"),
  alternates: {
    canonical: "/",
  },
  keywords: [
    "protection incendie Saint-Prex",
    "protection incendie canton de Vaud",
    "travaux coupe-feu Vaud",
    "compartimentage coupe-feu Suisse romande",
    "peinture intumescente Vaud",
    "pose coupe-feu",
    "mise en conformité coupe-feu Vaud",
    "conseils études mise en conformité incendie Vaud",
    "contrôle traversées joints coupe-feu ECA Vaud",
    "remise aux normes ECA Vaud",
    "revêtements coupe-feu acoustiques Vaud",
    "isolation technique CVSE thermique acoustique coupe-feu",
    "calfeutrement coupe-feu",
    "joints coupe-feu Vaud",
    "joints de dilatation coupe-feu",
    "joints de raccordement coupe-feu",
    "rembourrage de gaines coupe-feu",
    "protection incendie Suisse romande",
  ],
  verification: {
    google: "sq7upoM6w7GM9GLu6Frz3QZYhf3vjFZm_hROapcoH4Q",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Ti Renovations / protection incendie",
    description:
      "Un spécialiste expérimenté intervient à Saint-Prex et partout dans le canton de Vaud.",
    locale: "fr_CH",
    type: "website",
    siteName: "Ti Renovations",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ti Renovations / protection incendie",
    description:
      "Pose de protections incendie et compartimentage coupe-feu à Saint-Prex et partout dans le canton de Vaud, sans sous-traitance.",
  },
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Ti Renovations",
  url: "https://ti-renovations.vercel.app",
  image: "https://ti-renovations.vercel.app/logo-ti-renovations.jpeg",
  description:
    "Spécialiste expérimenté en exécution et pose de protections incendie, compartimentage coupe-feu et peinture intumescente à Saint-Prex, dans le canton de Vaud et en Suisse romande. Intervention personnelle sur chaque chantier, sans sous-traitance.",
  telephone: "+41797749172",
  email: "ti-renovations@bluewin.ch",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Route de Rolle 13",
    postalCode: "1162",
    addressLocality: "Saint-Prex",
    addressRegion: "Vaud",
    addressCountry: "CH",
  },
  areaServed: ["Canton de Vaud", "Suisse romande"],
  knowsAbout: [
    "Protection incendie",
    "Compartimentage coupe-feu",
    "Peinture intumescente",
    "Calfeutrement coupe-feu",
    "Mise en conformité incendie",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr-CH" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
