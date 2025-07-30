import React from "react";
import Template from "../../components/transition";
import { ReactLenis } from "../../lib/lenis";
import "~/styles/components.css";
import "~/styles/normalize.css";
import "~/styles/style.css";
import "~/styles/styleguide.css";
import Footer from "../../components/layout/main/footer"; // Import the footer
import Header from "../../components/layout/main/header/header";
import { Toaster } from '~/components/ui/sonner';


export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root>
      <Template>

        <div className="scrollbar" data-scrollbar="" data-scrollbar-drag="false">
         <Toaster position="bottom-right" richColors closeButton />
          <div
            className="thumb"
            data-scrollbar-thumb=""
            data-scrollbar-thumb-height="variable"
          />
        </div>
        <main
          className="main"
          id="main"
          data-barba="container"
          data-barba-namespace="home"
        >   
            <Header />
          <div className="main-wrap" id="main-wrap" data-scroll-container="">
            {children}
            <Footer />  
          </div>
        </main>
      </Template>
    </ReactLenis>
  );
}