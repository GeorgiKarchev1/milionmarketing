'use client';

import Link from 'next/link';
import { useSession } from 'next-auth/react';

const TEMPLATES = [
  {
    id: 'standard',
    name: 'Standard',
    description: 'Clean and professional README template',
    features: ['Project overview', 'Installation instructions', 'Basic usage guide', 'Simple badge support'],
    premium: false,
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Simple and concise README',
    features: ['Minimalist design', 'Concise sections', 'Light on details', 'Focus on essentials'],
    premium: false,
  },
  {
    id: 'developer',
    name: 'Developer',
    description: 'GitHub-optimized README for working projects',
    features: ['Clean, compatible styling', 'Working code examples', 'Practical documentation', 'Standard sections'],
    premium: false,
  },
  {
    id: 'techShowcase',
    name: 'Tech Showcase',
    description: 'Visually appealing README with code highlights',
    features: ['Syntax highlighting', 'Interactive code blocks', 'Enhanced readability', 'Beautiful styling'],
    premium: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Professional README for commercial projects',
    features: ['Business-oriented structure', 'Licensing information', 'Support details', 'Professional formatting'],
    premium: true,
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Sleek, contemporary style with visual elements',
    features: ['Emoji integration', 'Modern design', 'Visual hierarchy', 'Enhanced navigation'],
    premium: true,
  },
];

export default function TemplatesPage() {
  const { data: session } = useSession();
  const isPremiumUser = !!session;

  return (
    <main className="flex min-h-screen flex-col items-center py-24 px-4">
      <div className="w-full max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            README Templates
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Choose from our collection of professionally designed README templates to showcase your project.
          </p>
          {!isPremiumUser && (
            <div className="mt-6">
              <Link 
                href="/pricing"
                className="px-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-600 text-white rounded-lg font-semibold hover:from-amber-600 hover:to-yellow-700 transition-all inline-block"
              >
                Upgrade for Premium Templates
              </Link>
            </div>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEMPLATES.map((template) => (
            <div 
              key={template.id}
              className={`template-card relative rounded-xl overflow-hidden border bg-gray-800/50 backdrop-blur-sm shadow-xl transition-all ${
                template.premium ? 'border-amber-500/50' : 'border-gray-700'
              }`}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl font-bold text-white">{template.name}</h2>
                  {template.premium && (
                    <span className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black text-xs px-2 py-1 rounded-full font-medium">
                      PREMIUM
                    </span>
                  )}
                </div>
                
                <p className="text-gray-300 mb-4">{template.description}</p>
                
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-400 mb-2">Features</h3>
                  <ul className="space-y-1">
                    {template.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="text-green-400 mt-1">✓</span>
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <Link
                    href={`/generator?template=${template.id}`}
                    className={`inline-block w-full text-center px-4 py-2 rounded font-medium transition-colors ${
                      template.premium && !isPremiumUser
                        ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    {template.premium && !isPremiumUser ? 'Premium Only' : 'Use Template'}
                  </Link>
                </div>
              </div>
              
              {template.premium && !isPremiumUser && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                  <div className="text-center p-6">
                    <div className="bg-black/80 rounded-full p-3 mx-auto mb-4 w-16 h-16 flex items-center justify-center">
                      <svg className="h-8 w-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Premium Template</h3>
                    <p className="text-gray-300 mb-4">Unlock premium templates by signing in with GitHub.</p>
                    <button
                      onClick={() => {}}
                      className="px-5 py-2 bg-gradient-to-r from-amber-500 to-yellow-600 text-white rounded-lg font-medium hover:from-amber-600 hover:to-yellow-700 transition-all"
                    >
                      Upgrade to Premium
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold mb-4">Need a Custom Template?</h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            We can create custom README templates tailored to your specific requirements. Contact us to discuss your needs.
          </p>
          <Link
            href="/contact"
            className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors inline-block"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
} 