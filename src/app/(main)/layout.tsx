import React from "react";

import Template from "../../components/transition"
import { ReactLenis } from "../../lib/lenis";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root>
      <Template>
         <main
          className="main"
          id="main"
          data-barba="container"
          data-barba-namespace="home"
        >
        <div className="main-wrap" id="main-wrap" data-scroll-container="">
        {children}
        </div>
        </main>

      </Template>    
    </ReactLenis>
  );
}