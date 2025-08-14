
import "../styles/globals.css";
import { type Metadata } from "next";
import { Geist } from "next/font/google";
export const metadata: Metadata = {
  title: {
    default: 'Gold Brand - Boutique de Mode de Luxe à Tanger',
    template: '%s | Gold Brand Tanger',
  },
  description:
    'Découvrez la mode de luxe chez Gold Brand à Tanger. Vêtements, accessoires et marques prestigieuses comme Gucci, Louis Vuitton, MyBrand et plus encore. Qualité exceptionnelle et style raffiné. 📲 +212 609-153518 📍 Rond point Kricket Boubana, الرهراه طنجة. Suivez-nous sur TikTok : https://www.tiktok.com/@goldbrands40?_t=8hkWdjWFIDB&_r=1',
  keywords: [
    // English
    'Gold Brand',
    'Luxury Fashion Tanger',
    'Designer Clothes Morocco',
    'Gucci Tanger',
    'Louis Vuitton Tanger',
    'MyBrand Tanger',
    'Luxury Store Morocco',
    'Fashion Boutique Tanger',
    // French
    'Mode de luxe Tanger',
    'Vêtements de marque Tanger',
    'Boutique Gucci Maroc',
    'Boutique Louis Vuitton Maroc',
    'Marques de luxe Maroc',
    'Vêtements haut de gamme Tanger',
    'Boutique de luxe Maroc',
    'Mode premium Tanger',
    // Darija (transliterated for SEO)
    'luks moda tanger',
    'hwayej brand tanger',
    'mahat lmarkat l3alamia maroc',
    'boutique Gucci maroc',
    'boutique LV maroc',
    'malabes luks tanger'
  ],
  metadataBase: new URL('https://goldbrand2.vercel.app'),
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
  openGraph: {
    title: 'Gold Brand - Boutique de Mode de Luxe à Tanger',
    description:
      'Boutique de mode de luxe à Tanger avec Gucci, Louis Vuitton, MyBrand et plus. 📲 +212 609-153518 📍 Rond point Kricket Boubana, الرهراه طنجة.',
    url: 'https://goldbrand2.vercel.app',
    siteName: 'Gold Brand',
    images: [
      {
        url: '/mainPic1.webp',
        width: 1200,
        height: 630,
        alt: 'Gold Brand Homepage',
      },
    ],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gold Brand - Boutique de Mode de Luxe',
    description:
      'Boutique de mode de luxe à Tanger. Gucci, Louis Vuitton, MyBrand & plus. 📲 +212 609-153518 📍 Rond point Kricket Boubana, الرهراه طنجة.',
    images: ['/mainPic1.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable}`}>
      <body>{children}</body>
    </html>
  );
}
