"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { VideoPlayer } from "@/components/ui/VideoPlayer";

const PROJECTS = [
  {
    id: 1,
    title: "Brand Elevation",
    category: "Campaign",
    videoUrl: "https://www.instagram.com/p/DR7PKp7k6t-/",
  },
  {
    id: 2,
    title: "Digital Mastery",
    category: "Social Media",
    videoUrl: "https://www.instagram.com/p/DPgsKT1jCOs/",
  },
  {
    id: 3,
    title: "Visual Impact",
    category: "Production",
    videoUrl: "https://www.instagram.com/p/DOOe-2hDK8m/",
  },
];

export function WorkShowcase() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
      });

      cardsRef.current.forEach((card, index) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
          y: 100,
          opacity: 0,
          duration: 1,
          delay: index * 0.2,
          ease: "power3.out",
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="work" className="py-16 md:py-24 bg-background relative overflow-hidden">
        {/* Background Decorative Line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="mb-12 md:mb-16 text-center">
          <h2 ref={titleRef} className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-4">
            Selected <span className="text-primary">Work</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
            A curated selection of our most impactful campaigns and visual storytelling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {PROJECTS.map((project, index) => (
            <div
              key={project.id}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="group relative flex flex-col"
            >
              <div className="aspect-[4/5] md:aspect-[9/16] w-full overflow-hidden rounded-xl bg-gray-900 border border-white/10 shadow-2xl transition-transform duration-500 group-hover:-translate-y-2 relative">
                 <div className="absolute inset-0 w-full h-full">
                    <VideoPlayer
                        src={project.videoUrl}
                        width="100%"
                        height="100%"
                        controls
                        // Instagram embeds can be tricky with 'light' mode or thumbnails, 
                        // so we might want to disable 'light' if thumbnails aren't auto-fetched correctly.
                        // However, react-player usually handles it if the URL supports oEmbed.
                        // If not, we'd need a custom thumbnail. For now, let's keep it simple.
                    />
                 </div>
              </div>
              
              <div className="mt-4 md:mt-6 text-center md:text-left">
                <p className="text-primary text-xs md:text-sm font-bold tracking-widest uppercase mb-1">{project.category}</p>
                <h3 className="text-xl md:text-2xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
