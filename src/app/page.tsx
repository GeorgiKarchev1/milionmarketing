import { Hero } from "@/components/sections/Hero";
import { WorkShowcase } from "@/components/sections/WorkShowcase";
import { ContactForm } from "@/components/sections/ContactForm";

export default function Home() {
  return (
    <>
      <Hero />
      <WorkShowcase />
      
      {/* Ready to Scale section filler before Contact Form */}
      <section id="about" className="py-20 md:py-32 bg-zinc-900 text-white">
        <div className="container mx-auto px-6 text-center">
             <h2 className="text-3xl md:text-5xl font-bold mb-6 md:mb-8">Ready to Scale?</h2>
             <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-8 md:mb-12 px-4">
                 We combine data-driven strategies with cutting-edge creative to deliver results that matter.
             </p>
        </div>
      </section>

      <ContactForm />
    </>
  );
}
