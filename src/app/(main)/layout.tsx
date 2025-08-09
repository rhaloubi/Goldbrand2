import type React from "react"
import Template from "../../components/transition"
import { ReactLenis } from "../../lib/lenis"
import "~/styles/components.css"
import "~/styles/normalize.css"
import "~/styles/style.css"
import "~/styles/styleguide.css"
import Footer from "../../components/layout/main/footer"
import Header from "../../components/layout/main/header/header"
import { Toaster } from "sonner"
import { verifyAuth } from "~/lib/auth-middleware"

export default async function MainLayout({ children }: { children: React.ReactNode }) {
 // const user: unknown = await verifyAuth()

  return (
   
      
      <ReactLenis root>
        <Template>
   
   <Toaster
        position="top-right"
        theme="dark"
        closeButton
        expand={true}
        visibleToasts={5}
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
          <div className="scrollbar" data-scrollbar="" data-scrollbar-drag="false">
            <div className="thumb" data-scrollbar-thumb="" data-scrollbar-thumb-height="variable" />
          </div>
          <main className="main" id="main" data-barba="container" data-barba-namespace="home">
            <Header />
            <div className="main-wrap" id="main-wrap" data-scroll-container="">
              {children}
              <Footer />
            </div>
          </main>
        </Template>
      </ReactLenis>
  )
}