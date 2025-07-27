import React from "react";

import Template from "../../components/transition"
import { ReactLenis } from "../../lib/lenis";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root>
      <Template>
        <main>{children}</main>
      </Template>    
    </ReactLenis>
  );
}