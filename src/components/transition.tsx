"use client";

import { animatePageIn } from "../lib/animation";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Template({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    animatePageIn();
  }, [pathname]); // Re-run animation when pathname changes

  return (
    <div>
      <div
        id="banner-1"
        style={{
          backgroundColor: "#FFC100",
        }}
        className="min-h-screen z-10 fixed top-0 left-0 w-1/4"
      />
      <div
        id="banner-2"
        style={{
          backgroundColor: "#FFC100",
        }}
        className="min-h-screen z-10 fixed top-0 left-1/4 w-1/4"
      />
      <div
        id="banner-3"
        style={{
          backgroundColor: "#FFC100",
        }}
        className="min-h-screen z-10 fixed top-0 left-2/4 w-1/4"
      />
      <div
        id="banner-4"
        style={{
          backgroundColor: "#FFC100",
        }}
        className="min-h-screen z-10 fixed top-0 left-3/4 w-1/4"
      />
      {children}
    </div>
  );
}
