'use client';

import React, { useState, useEffect, createContext, useContext } from 'react';
import { useSession, signIn } from 'next-auth/react';
import MarkdownPreview from './MarkdownPreview';
import { RepositoryData } from '@/app/types';
import Link from 'next/link';

// Admin user email
const ADMIN_EMAIL = 'goshoo429@gmail.com';

// Create a context for premium status
export const PremiumContext = createContext<{
  isPremium: boolean;
  isPremiumEnabled: boolean;
  togglePremium?: () => void;
}>({
  isPremium: false,
  isPremiumEnabled: true,
});

export const usePremium = () => useContext(PremiumContext);

// Export provider to wrap the app
export function PremiumProvider({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const [premiumEnabled, setPremiumEnabled] = useState(true);
  
  // Check if user is admin
  const isAdmin = session?.user?.email === ADMIN_EMAIL;
  
  // Check if user has premium access
  const isPremium = isAdmin && premiumEnabled;
  
  // Toggle premium status
  const togglePremium = () => {
    setPremiumEnabled(!premiumEnabled);
  };
  
  return (
    <PremiumContext.Provider value={{ isPremium, isPremiumEnabled: premiumEnabled, togglePremium }}>
      {children}
    </PremiumContext.Provider>
  );
}

const TEMPLATES = [
  {
    id: 'standard',
    name: 'Standard',
    description: 'Clean and professional README with essential sections and badges',
    styleClass: 'standard',
    premium: false,
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Simple and concise README focused on getting started quickly',
    styleClass: 'minimal',
    premium: false,
  },
  {
    id: 'developer',
    name: 'Developer',
    description: 'GitHub-optimized README with practical code examples',
    styleClass: 'developer',
    premium: false,
  },
  {
    id: 'detailed',
    name: 'Detailed',
    description: 'Comprehensive documentation with extensive explanations',
    styleClass: 'detailed',
    premium: false,
  },
  {
    id: 'techShowcase',
    name: 'Tech Showcase',
    description: 'Visually appealing README highlighting the tech stack',
    styleClass: 'techShowcase',
    premium: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Professional documentation for commercial projects',
    styleClass: 'enterprise',
    premium: true,
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Sleek, contemporary style with clean formatting',
    styleClass: 'modern',
    premium: true,
  },
];

interface ReadmeGeneratorProps {
  initialRepoData?: RepositoryData;
}

export default function ReadmeGenerator({ initialRepoData }: ReadmeGeneratorProps) {
  const { data: session } = useSession();
  const { isPremium } = usePremium(); // Use the context instead of direct check
  const [repoUrl, setRepoUrl] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [repoData, setRepoData] = useState<RepositoryData | null>(initialRepoData || null);
  const [showPremiumAlert, setShowPremiumAlert] = useState(false);
  const [generationCount, setGenerationCount] = useState(0);
  const [showAuthAlert, setShowAuthAlert] = useState(false);
  const [showLimitAlert, setShowLimitAlert] = useState(false);
  
  // Free tier limits
  const FREE_GENERATION_LIMIT = 3;
  
  // Load generation count from localStorage on component mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedCount = localStorage.getItem('readmeGenerationCount');
      if (savedCount) {
        setGenerationCount(parseInt(savedCount, 10));
      }
    }
  }, []);
  
  // Initialize from URL parameters
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const templateId = urlParams.get('template');
      
      if (templateId) {
        const template = TEMPLATES.find(t => t.id === templateId);
        if (template) {
          if (template.premium && !isPremium) {
            setShowPremiumAlert(true);
          } else {
            setSelectedTemplate(template);
          }
        }
      }
    }
  }, [isPremium]);
  
  // Handle template selection with premium check
  const handleTemplateSelect = (template: typeof TEMPLATES[0]) => {
    if (template.premium && !isPremium) {
      setShowPremiumAlert(true);
      // Don't update the selection for non-premium users
      return;
    }
    
    setShowPremiumAlert(false);
    setSelectedTemplate(template);
  };
  
  // Pre-fill repo URL if data is passed
  useEffect(() => {
    if (initialRepoData?.repoUrl) {
      setRepoUrl(initialRepoData.repoUrl);
    }
  }, [initialRepoData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if user is authenticated
    if (!session) {
      setShowAuthAlert(true);
      return;
    }
    
    // Check if free user has reached generation limit
    if (!isPremium && generationCount >= FREE_GENERATION_LIMIT) {
      setShowLimitAlert(true);
      return;
    }
    
    // Prevent premium template usage for non-premium users
    if (selectedTemplate.premium && !isPremium) {
      setShowPremiumAlert(true);
      return;
    }
    
    setIsLoading(true);
    setError('');
    setRepoData(null);

    try {
      // Check session token
      if (!session?.accessToken) {
        console.warn('No access token found in session');
      }
      
      const response = await fetch('/api/analyze-repo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          repoUrl,
          templateId: selectedTemplate.id 
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to analyze repository');
      }

      const data = await response.json();
      
      if (!data || !data.name) {
        throw new Error('Invalid repository data returned');
      }
      
      setRepoData(data);
      
      // Increment and save generation count for free users
      if (!isPremium) {
        const newCount = generationCount + 1;
        setGenerationCount(newCount);
        localStorage.setItem('readmeGenerationCount', newCount.toString());
      }
    } catch (err: any) {
      console.error('Error generating README:', err);
      setError(err.message || 'Failed to analyze repository. Please check the URL and try again.');
      
      // Handle authentication errors
      if (err.message?.includes('API rate limit') || err.message?.includes('authentication')) {
        setTimeout(() => setShowAuthAlert(true), 500);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-xl p-8 border border-gray-700">
        <h2 className="text-2xl font-bold mb-6 text-center">
          <span className="bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600 text-transparent bg-clip-text">Quick</span>
          <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text">Readme</span>
        </h2>
        
        {showPremiumAlert && (
          <div className="fixed inset-0 bg-gray-900/80 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-gray-800 rounded-xl shadow-2xl border border-amber-700 p-8 max-w-md mx-4 animate-fade-in">
              <div className="text-center mb-6">
                <div className="bg-amber-500/20 rounded-full p-4 inline-block mb-4">
                  <svg className="h-10 w-10 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">Premium Template</h3>
                <p className="text-gray-300 mb-6">This template requires a subscription. Choose a plan to access all premium templates with enhanced features.</p>
                <button
                  onClick={() => {
                    setShowPremiumAlert(false);
                    // Navigate to home page with pricing section and ensure scrolling
                    window.location.href = '/#pricing';
                    
                    // Using setTimeout to ensure the redirect happens first, then the scroll
                    setTimeout(() => {
                      const pricingSection = document.getElementById('pricing');
                      if (pricingSection) {
                        pricingSection.scrollIntoView({ behavior: 'smooth' });
                      }
                    }, 500);
                  }}
                  className="w-full px-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-600 text-black font-bold rounded-lg hover:from-amber-600 hover:to-yellow-700 transition-all shadow-lg hover:shadow-amber-500/25"
                >
                  <div className="flex items-center justify-center">
                    <span>View Pricing Plans</span>
                    <svg className="ml-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </button>
                <button 
                  onClick={() => setShowPremiumAlert(false)}
                  className="mt-4 text-gray-400 hover:text-white transition-colors text-sm"
                >
                  Use Free Template
                </button>
              </div>
            </div>
          </div>
        )}
        
        {showAuthAlert && (
          <div className="fixed inset-0 bg-gray-900/80 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-gray-800 rounded-xl shadow-2xl border border-blue-700 p-8 max-w-md mx-4 animate-fade-in">
              <div className="text-center mb-6">
                <div className="bg-blue-500/20 rounded-full p-4 inline-block mb-4">
                  <svg className="h-10 w-10 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">Authentication Required</h3>
                <p className="text-gray-300 mb-6">Please sign in with GitHub to generate README files and unlock features.</p>
                <button
                  onClick={() => signIn('github')}
                  className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all shadow-lg hover:shadow-blue-500/25"
                >
                  <div className="flex items-center justify-center">
                    <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0022 12c0-5.523-4.477-10-10-10z" clipRule="evenodd" />
                    </svg>
                    Sign in with GitHub
                  </div>
                </button>
                <button 
                  onClick={() => setShowAuthAlert(false)}
                  className="mt-4 text-gray-400 hover:text-white transition-colors text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
        
        {showLimitAlert && (
          <div className="fixed inset-0 bg-gray-900/80 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-gray-800 rounded-xl shadow-2xl border border-red-700 p-8 max-w-md mx-4 animate-fade-in">
              <div className="text-center mb-6">
                <div className="bg-red-500/20 rounded-full p-4 inline-block mb-4">
                  <svg className="h-10 w-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">Generation Limit Reached</h3>
                <p className="text-gray-300 mb-6">You've used all {FREE_GENERATION_LIMIT} free generations. Subscribe to a plan to continue generating README files.</p>
                <button
                  onClick={() => {
                    setShowLimitAlert(false);
                    // Navigate to home page with pricing section and ensure scrolling
                    window.location.href = '/#pricing';
                    
                    // Using setTimeout to ensure the redirect happens first, then the scroll
                    setTimeout(() => {
                      const pricingSection = document.getElementById('pricing');
                      if (pricingSection) {
                        pricingSection.scrollIntoView({ behavior: 'smooth' });
                      }
                    }, 500);
                  }}
                  className="w-full px-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-600 text-black font-bold rounded-lg hover:from-amber-600 hover:to-yellow-700 transition-all shadow-lg hover:shadow-amber-500/25"
                >
                  <div className="flex items-center justify-center">
                    <span>View Pricing Plans</span>
                    <svg className="ml-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </button>
                <button 
                  onClick={() => setShowLimitAlert(false)}
                  className="mt-4 text-gray-400 hover:text-white transition-colors text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="repoUrl" className="block text-sm font-medium text-gray-300 mb-2">
              GitHub Repository URL
            </label>
            <div className="relative">
              <input
                type="url"
                id="repoUrl"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/username/repository"
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 0C4.477 0 0 10c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0110 4.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C17.137 18.167 20 14.418 20 10c0-5.523-4.477-10-10-10z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-gray-300">
                Select Template
              </label>
              {isPremium ? (
                <span className="text-xs bg-gradient-to-r from-amber-400 to-yellow-500 text-black px-2 py-0.5 rounded-full font-medium">
                  Premium Enabled
                </span>
              ) : (
                <span className="text-xs text-gray-400">
                  <span className="mr-1">🔓</span> Basic templates only
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {TEMPLATES.map((template) => (
                <div 
                  key={template.id}
                  onClick={() => handleTemplateSelect(template)}
                  className={`template-card relative cursor-pointer rounded-lg border p-4 transition-all ${
                    selectedTemplate.id === template.id
                      ? 'border-blue-500 bg-blue-500/10'
                      : 'border-gray-700 bg-gray-800/50 hover:border-gray-500'
                  } ${template.premium && !isPremium ? 'opacity-60' : ''}`}
                >
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-lg mb-1">{template.name}</h3>
                    {template.premium && (
                      <span className="bg-amber-400 text-black text-xs px-1.5 py-0.5 rounded font-medium flex items-center">
                        <svg className="h-3 w-3 mr-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                        PRO
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 text-sm">{template.description}</p>
                  
                  {template.premium && !isPremium && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-lg">
                      <div className="bg-black/80 rounded-full p-1.5">
                        <svg className="h-5 w-5 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {error && (
            <div className="bg-red-900/30 border border-red-700 text-red-300 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="submit"
              disabled={isLoading || (selectedTemplate.premium && !isPremium)}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </span>
              ) : (
                'Generate README'
              )}
            </button>
          </div>
          
          {!isPremium && session && (
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-400">
                <span className="font-medium">{FREE_GENERATION_LIMIT - generationCount}</span> free generations remaining
                {generationCount > 0 && (
                  <span className="ml-2">
                    (<span className="text-green-400">{generationCount}</span> used)
                  </span>
                )}
              </p>
            </div>
          )}

          {session ? (
            <div className="mt-6 flex items-center justify-center space-x-4 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <svg className="h-4 w-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Using authenticated GitHub access</span>
              </div>
            </div>
          ) : (
            <div className="mt-6 text-center">
              <p className="text-sm text-yellow-400 flex items-center justify-center">
                <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <span>Using unauthenticated GitHub access (rate limits apply)</span>
                <button
                  onClick={() => signIn('github')}
                  className="ml-3 text-blue-400 hover:text-blue-300 underline text-sm font-medium"
                >
                  Sign in
                </button>
              </p>
            </div>
          )}
        </form>
      </div>

      {repoData && repoData.readmeContent && (
        <div className="mt-8 bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-xl p-8 border border-gray-700">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Generated README</h2>
          </div>
          
          <div className="bg-gray-900 rounded-lg p-6 overflow-auto shadow-inner max-h-[600px] mt-4">
            <MarkdownPreview 
              markdown={repoData.readmeContent} 
              templateType={selectedTemplate.styleClass} 
            />
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            <button
              onClick={() => {
                if (repoData.readmeContent) {
                  navigator.clipboard.writeText(repoData.readmeContent);
                  alert('README copied to clipboard!');
                }
              }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
            >
              Copy to Clipboard
            </button>
            <a
              href={`data:text/markdown;charset=utf-8,${encodeURIComponent(repoData.readmeContent)}`}
              download="README.md"
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded transition-colors"
            >
              Download README.md
            </a>
            <button
              onClick={() => setRepoData(null)}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded transition-colors"
            >
              Start Over
            </button>
          </div>
          <div className="mt-6 pt-6 border-t border-gray-700">
            <h3 className="text-xl font-bold mb-4">Repository Info</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-gray-400 mb-1">Repository:</p>
                <p className="font-semibold">{repoData.name}</p>
              </div>
              {repoData.language && (
                <div>
                  <p className="text-gray-400 mb-1">Primary Language:</p>
                  <p className="font-semibold">{repoData.language}</p>
                </div>
              )}
              {repoData.topics && repoData.topics.length > 0 && (
                <div className="md:col-span-2">
                  <p className="text-gray-400 mb-1">Topics:</p>
                  <div className="flex flex-wrap gap-2">
                    {repoData.topics.map(topic => (
                      <span key={topic} className="px-2 py-1 bg-blue-900/50 text-blue-300 text-xs rounded-full">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 