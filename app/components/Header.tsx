'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';
import { usePremium } from './ReadmeGenerator';

// Admin user email (should match the one in API routes)
const ADMIN_EMAIL = 'goshoo429@gmail.com'; // Admin email

export default function Header() {
  const { data: session } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Use premium context instead of local state
  const { isPremium, isPremiumEnabled, togglePremium } = usePremium();
  
  // Check if user is admin
  const isAdmin = session?.user?.email === ADMIN_EMAIL;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900/90 backdrop-blur-md border-b border-gray-800">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-xl font-bold">
              <span className="bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600 text-transparent bg-clip-text">Quick</span>
              <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text">Readme</span>
            </Link>
          </div>
          
          {/* Desktop auth section */}
          <div className="hidden md:flex items-center space-x-4">
            {session ? (
              <div className="flex items-center">
                <div className="flex items-center mr-3">
                  {session.user?.image && (
                    <img
                      src={session.user.image}
                      alt={session.user.name || "User"}
                      className="w-8 h-8 rounded-full mr-2"
                    />
                  )}
                  <div>
                    <div className="flex items-center">
                      <span className="text-sm text-gray-300 font-medium">{session.user?.name}</span>
                      {isPremium && (
                        <span className="ml-2 text-xs bg-gradient-to-r from-amber-400 to-yellow-500 text-black px-1.5 py-0.5 rounded-full font-medium">
                          PREMIUM
                        </span>
                      )}
                      {isAdmin && (
                        <span className="ml-2 text-xs bg-gradient-to-r from-red-400 to-red-500 text-white px-1.5 py-0.5 rounded-full font-medium">
                          ADMIN
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-gray-400 block">
                      {isPremium ? 'Access to all templates' : 'Free tier'}
                    </span>
                    {/* Premium toggle for admin */}
                    {isAdmin && (
                      <button 
                        onClick={togglePremium}
                        className="text-xs mt-1 underline text-blue-400 hover:text-blue-300"
                      >
                        {isPremiumEnabled ? 'Disable Premium' : 'Enable Premium'}
                      </button>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg text-sm hover:from-blue-600 hover:to-purple-700 transition-all whitespace-nowrap"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => signIn('github', { prompt: 'login', callbackUrl: '/' })}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg text-sm hover:from-blue-600 hover:to-purple-700 transition-all"
              >
                Sign In with GitHub
              </button>
            )}
          </div>
          
          {/* Mobile auth section */}
          <div className="flex md:hidden items-center">
            {session ? (
              <>
                <div className="mr-2">
                  {isPremium && (
                    <span className="inline-flex items-center px-2 py-1 text-xs bg-gradient-to-r from-amber-400 to-yellow-500 text-black rounded-full font-medium">
                      PREMIUM
                    </span>
                  )}
                  {isAdmin && (
                    <span className="inline-flex items-center ml-1 px-2 py-1 text-xs bg-gradient-to-r from-red-400 to-red-500 text-white rounded-full font-medium">
                      A
                    </span>
                  )}
                </div>
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="flex items-center"
                >
                  {session.user?.image ? (
                    <img
                      src={session.user.image}
                      alt={session.user.name || "User"}
                      className="w-8 h-8 rounded-full"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                      {session.user?.name?.charAt(0) || 'U'}
                    </div>
                  )}
                </button>
              </>
            ) : (
              <button
                onClick={() => signIn('github', { prompt: 'login', callbackUrl: '/' })}
                className="px-3 py-1.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg text-xs hover:from-blue-600 hover:to-purple-700 transition-all"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
      
      {/* Mobile menu dropdown */}
      {mobileMenuOpen && session && (
        <div className="md:hidden bg-gray-800 border-t border-gray-700 py-3 px-4 shadow-lg">
          <div className="mb-2 text-sm text-gray-300 font-medium">
            {session.user?.name}
          </div>
          {/* Premium toggle for admin (mobile) */}
          {isAdmin && (
            <button 
              onClick={togglePremium}
              className="block w-full text-left py-2 px-3 text-sm text-blue-400 hover:bg-gray-700 rounded transition-colors mb-2"
            >
              {isPremiumEnabled ? 'Disable Premium' : 'Enable Premium'}
            </button>
          )}
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="w-full text-left py-2 px-3 text-sm text-gray-300 hover:bg-gray-700 rounded transition-colors"
          >
            Sign Out
          </button>
        </div>
      )}
    </header>
  );
} 