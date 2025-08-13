// app/(main)/layout.tsx
import { type Metadata } from 'next'
import "~/styles/components.css"
import "~/styles/normalize.css"
import "~/styles/style.css"
import "~/styles/styleguide.css"
import type React from "react"
import Template from "../../components/transition"
import { ReactLenis } from "../../lib/lenis"
import Footer from "../../components/layout/main/footer"
import Header from "../../components/layout/main/header/header"
import { Toaster } from "sonner"
import { verifyAuth } from "~/lib/auth-middleware"
import AuthHandler from "~/components/auth/AuthHandler"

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


export default async function MainLayout({ children }: { children: React.ReactNode }) {
  const authResult = await verifyAuth()

  return (
    <>
      {/* Client-side auth handler for sessionStorage and toast management */}
      <AuthHandler authResult={authResult} />
      
      {/* Move Toaster outside of complex layout structure for better performance */}
      <Toaster
        position="top-right"
        theme="dark"
        closeButton
        expand={true}
        visibleToasts={3}
        duration={4000}
        toastOptions={{
          style: {
            background: "#000000",
            color: "#ffffff",
            border: "1px solid #fbbf24",
            fontFamily: "'Formula Condensed', sans-serif",
          },
          className: "toast-immediate",
        }}
        offset={20}
      />
      
      <ReactLenis root>
        <Template>
          <div className="scrollbar" data-scrollbar="" data-scrollbar-drag="false">
            <div className="thumb" data-scrollbar-thumb="" data-scrollbar-thumb-height="variable" />
          </div>
          <main className="main bg-black" id="main" data-barba="container" data-barba-namespace="home">
            <Header />
            <div className="main-wrap" id="main-wrap" data-scroll-container="">
              {children}
              <Footer />
            </div>
          </main>
        </Template>
      </ReactLenis>
    </>
  )
}