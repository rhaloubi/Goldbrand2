'use client'; // Needed if you're using App Router and this is a client component

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Image from 'next/image';

const HeroSection: React.FC = () => {
  const scrollTextRef = useRef<HTMLHeadingElement>(null);
  const dressRef = useRef<HTMLSpanElement>(null);
  const impressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!scrollTextRef.current || !dressRef.current || !impressRef.current) return;

    gsap.fromTo(
      scrollTextRef.current,
      { opacity: 1, scale: 0.9 },
      { opacity: 1, scale: 1.1, duration: 2.5, ease: 'elastic.out(1, 0.5)', yoyo: true, repeat: -1 }
    );

    gsap.fromTo(dressRef.current, 
      { x: '-100%', opacity: 0 },
      { x: '0%', opacity: 1, duration: 1.5, ease: 'power4.out' }
    );

    gsap.fromTo(impressRef.current, 
      { x: '100%', opacity: 0 },
      { x: '0%', opacity: 1, duration: 1.5, ease: 'power4.out', delay: 0.5 }
    );

    const handleScroll = () => {
      if (!scrollTextRef.current) return;
      if (window.scrollY > 50) {
        gsap.to(scrollTextRef.current, { opacity: 0, duration: 0.5 });
      } else {
        gsap.to(scrollTextRef.current, { opacity: 1, duration: 0.5 });
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative bg-black overflow-hidden h-[100vh] sm:h-[110vh]">
      <div id="hero-splide" className="splide h-full">
        <div className="splide__track h-full">
          <ul className="splide__list h-full">
            <li className="splide__slide h-full">
              <div className="relative z-10 h-full">
                <div className="object-wrapper h-full media-style-container">
                  {/* Desktop Image */}
                  <div className="hidden lg:block h-full">
                    <Image
                      src="/img/hero-nike.jpg"
                      alt="Nike Desktop"
                      width={1920}
                      height={1080}
                      className="w-full h-full object-cover"
                      priority
                    />
                  </div>
                  {/* Mobile Image */}
                  <div className="lg:hidden h-full">
                    <Image
                      src="/img/heroSm.jpg"
                      alt="Nike Mobile"
                      width={1080}
                      height={1080}
                      className="w-full h-full object-cover"
                      priority
                    />
                  </div>
                </div>

                {/* "Dress to Impress" text */}
                <div className="absolute inset-0 flex items-center justify-center text-center text-white p-4">
                  <h1
                    className="text-[8rem] lg:text-[9rem] font-bold leading-none text-white"
                    style={{
                      position: 'absolute',
                      top: '80vh',
                      transform: 'translateY(-50%)',
                    }}
                  >
                    <span ref={dressRef} style={{ display: 'inline-block', marginRight: '1rem' }}>Dress</span>
                    <span>to </span>
                    <span ref={impressRef} style={{ display: 'inline-block' }}>Impress.</span>
                  </h1>
                </div>

                {/* Scroll down text */}
                <div
                  className="absolute bottom-1 right-2 md:bottom-[12vh] md:right-4 flex justify-end items-center"
                >
                  <h2
                    className="relative text-black hover:text-[#F0AE2C] text-sm md:text-[17px] font-bold"
                    ref={scrollTextRef}
                    style={{
                      textShadow:
                        '0 0 1px #F9D00F, 0 0 1px #F9D00F, 0 0 3px #F9D00F, 0 0 1px #F9D00F, 0 0 1px #F9D00F',
                    }}
                  >
                    scroll down
                  </h2>
                </div>
              </div>
            </li>
          </ul>
        </div>
        <div className="splide__arrows flex justify-between items-center mt-5 px-5 lg:px-10">
          {/* Arrows content */}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
