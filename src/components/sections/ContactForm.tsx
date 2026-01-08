"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function ContactForm() {
  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [formState, setFormState] = useState<"idle" | "submitting" | "success">("idle");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
      });

      gsap.from(formRef.current, {
        scrollTrigger: {
          trigger: formRef.current,
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.2,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    // Simulate submission
    setTimeout(() => {
      setFormState("success");
    }, 1500);
  };

  return (
    <section ref={containerRef} className="py-20 md:py-32 bg-black relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-purple-900/20 via-black to-black z-0 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 ref={titleRef} className="text-3xl md:text-5xl font-bold tracking-tighter mb-4 text-white">
              Let's Build Something <span className="text-primary">Great</span>
            </h2>
            <p className="text-gray-400 max-w-lg mx-auto text-sm md:text-base">
              Ready to take your brand to the next level? Fill out the form below and we'll get back to you shortly.
            </p>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 md:space-y-8 bg-white/5 p-6 md:p-10 rounded-2xl border border-white/10 backdrop-blur-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-gray-300">Name</label>
                <input
                  id="name"
                  required
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-300">Email</label>
                <input
                  id="email"
                  required
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="service" className="text-sm font-medium text-gray-300">Interested In</label>
              <select
                id="service"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none cursor-pointer"
              >
                <option value="" className="bg-zinc-900">Select a service</option>
                <option value="marketing" className="bg-zinc-900">Digital Marketing</option>
                <option value="branding" className="bg-zinc-900">Branding & Identity</option>
                <option value="content" className="bg-zinc-900">Content Production</option>
                <option value="web" className="bg-zinc-900">Web Development</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
              <textarea
                id="message"
                required
                rows={4}
                placeholder="Tell us about your project..."
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={formState !== "idle"}
              className={cn(
                "w-full py-4 rounded-lg font-bold text-white transition-all duration-300 transform hover:scale-[1.02]",
                formState === "success" 
                  ? "bg-green-600 hover:bg-green-700" 
                  : "bg-primary hover:bg-primary/90"
              )}
            >
              {formState === "idle" && "Send Message"}
              {formState === "submitting" && "Sending..."}
              {formState === "success" && "Message Sent!"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

