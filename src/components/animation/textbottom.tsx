"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedTextProps {
  text: string;
}

const AnimatedText: React.FC<AnimatedTextProps> = ({ text }) => {
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (spanRef.current) {
      // Split the text into individual characters, preserving spaces
      const splitText = text
        .split("")
        .map((char) => {
          if (char === " ") {
            return '<span style="display:inline-block; width: 0.2em;">&nbsp;</span>';
          }
          return `<span style="display:inline-block;">${char}</span>`;
        })
        .join("");

      spanRef.current.innerHTML = splitText;

      const chars = spanRef.current.querySelectorAll("span");

      gsap.from(chars, {
        y: "100%",
        opacity: 0,
        duration: 1.7,
        ease: "power3.out",
        stagger: 0.05,
        scrollTrigger: {
          trigger: spanRef.current,
          start: "top 70%",
        },
      });
    }
  }, [text]);

  return (
    <span
      ref={spanRef}
      className="text-white text-[67px] lg:text-[140px] inline-block"
    >
      {text}
    </span>
  );
};

export default AnimatedText;