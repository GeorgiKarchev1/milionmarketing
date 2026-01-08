"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { Magnetic } from "@/components/ui/Magnetic";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Video Parallax
      gsap.to(videoRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        y: 200, // Move video down slower than scroll
        scale: 1.1, // Zoom in slightly
      });

      // Text Entrance
      tl.from(textRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out",
        delay: 0.5,
      });

      // Text Parallax
      gsap.to(textRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        y: -150, // Move text up faster than scroll
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[600px] w-full overflow-hidden bg-black flex items-center justify-center"
    >
      <div ref={videoRef} className="absolute inset-0 z-0 opacity-40 will-change-transform">
         <VideoPlayer
            src="https://www.youtube.com/watch?v=6XLuLEqRAlo"
            playing
            loop
            muted
            width="100%"
            height="100%"
            className="pointer-events-none scale-[3] md:scale-150" // Larger scale on mobile to cover portrait orientation
            config={{
                youtube: {
                  disablekb: 1,
                  iv_load_policy: 3,
                }
            }}
          />
      </div>
      
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-transparent to-black/50" />

      <div ref={textRef} className="relative z-20 container mx-auto px-4 text-center will-change-transform">
        <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white mb-6 mix-blend-difference">
          MILLION
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
            SOLUTIONS
          </span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto font-light tracking-wide px-4">
          Elevating brands through strategic marketing and visual excellence.
        </p>
        
      </div>
      
      {/* 3D-like decorative element using CSS/GSAP */}
      <div className="absolute bottom-10 left-10 w-20 h-20 border border-primary/30 rounded-full animate-pulse blur-xl hidden md:block" />
      <div className="absolute top-20 right-20 w-32 h-32 bg-primary/20 rounded-full blur-3xl hidden md:block" />
    </section>
  );
}
