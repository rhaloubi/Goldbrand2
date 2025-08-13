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
    default: 'Gold Brand - Luxury Fashion Store in Tanger',
    template: '%s | Gold Brand',
  },
  description: 'Discover luxury fashion at Gold Brand. Shop premium clothing, accessories, and more with exceptional quality and style.',
  metadataBase: new URL('https://goldbrand.com'),
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
  openGraph: {
    title: 'Gold Brand - Luxury Fashion Store in Tanger',
    description: 'Discover luxury fashion at Gold Brand. Shop premium clothing, accessories, and more with exceptional quality and style.',
    url: 'https://goldbrand.com',
    siteName: 'Gold Brand',
    images: [
      {
        url: '/img/mainPic1.webp',
        width: 1200,
        height: 630,
        alt: 'Gold Brand Homepage',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gold Brand - Luxury Fashion Store',
    description: 'Discover luxury fashion at Gold Brand. Shop premium clothing, accessories, and more with exceptional quality and style.',
    images: ['/img/mainPic1.webp'],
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
}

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