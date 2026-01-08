"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

export function Footer() {
  return (
    <footer id="contact" className="bg-black text-white py-16 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <Link href="/" className="text-3xl font-bold tracking-tighter mb-6 block">
              <span className="text-primary">Million</span> Marketing
            </Link>
            <p className="text-gray-400 max-w-sm">
              We create digital experiences that drive growth and build lasting connections between brands and people.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link href="#" className="hover:text-primary transition-colors">Digital Strategy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Content Production</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Social Media</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Web Development</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-gray-400">
              <li>hello@millionmarketing.com</li>
              <li>+1 (555) 123-4567</li>
              <li>Los Angeles, CA</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Million Marketing Solutions. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

