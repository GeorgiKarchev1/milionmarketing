'use client';

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import GitHubAnalyzer from "./components/GitHubAnalyzer";
import Header from "./components/Header";
import CheckoutButton from '@/app/components/CheckoutButton';
import AuthModal from '@/app/components/AuthModal';
import { useSession } from "next-auth/react";
import Head from 'next/head';

// Counter animation component
interface AnimatedCounterProps {
  endValue: number;
  duration?: number;
  startValue?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

function AnimatedCounter({ 
  endValue, 
  duration = 2000, 
  startValue = 0, 
  prefix = "", 
  suffix = "", 
  className = "" 
}: AnimatedCounterProps) {
  const [count, setCount] = useState(startValue);
  const countRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => {
      if (countRef.current) {
        observer.disconnect();
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = startValue;
    const end = endValue;
    const range = end - start;
    const steps = 50; // Use fixed number of steps for smoother animation
    const stepValue = range / steps;
    const stepTime = duration / steps;
    
    let current = start;
    const timer = setInterval(() => {
      current += stepValue;
      
      // Round to 1 decimal place for decimal values, or to integer otherwise
      const roundedValue = Number.isInteger(endValue) 
        ? Math.round(current) 
        : Math.round(current * 10) / 10;
        
      setCount(current >= end ? end : roundedValue);
      
      if (current >= end) {
        clearInterval(timer);
      }
    }, stepTime);
    
    return () => {
      clearInterval(timer);
    };
  }, [endValue, duration, startValue, isVisible]);

  return (
    <div ref={countRef} className={className}>
      {prefix}{count}{suffix}
    </div>
  );
}

export default function Home() {
  // Handle scrolling to section based on URL hash
  useEffect(() => {
    // Function to scroll to section
    const scrollToSection = () => {
      // Get the hash from the URL
      const hash = window.location.hash;
      if (hash) {
        // Remove the # symbol
        const sectionId = hash.substring(1);
        
        // Find the section element
        const section = document.getElementById(sectionId);
        if (section) {
          // Add a slight delay to ensure DOM is fully loaded
          setTimeout(() => {
            section.scrollIntoView({ behavior: 'smooth' });
          }, 300);
        }
      }
    };

    // Scroll on initial load
    scrollToSection();

    // Add event listener for hash changes
    window.addEventListener('hashchange', scrollToSection);

    // Clean up
    return () => {
      window.removeEventListener('hashchange', scrollToSection);
    };
  }, []);

  // State for auth modal
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { data: session } = useSession();

  // Function to handle generate button click
  const handleGenerateClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!session) {
      e.preventDefault();
      setShowAuthModal(true);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      <Head>
        <title>QuickReadme</title>
        <meta name="description" content="AI-powered README generator" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Header />
      
      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
            {/* Left Column - Text Content (3/5 width) */}
            <div className="lg:col-span-3 text-left">
              <span className="inline-block px-4 py-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full text-blue-400 font-medium text-sm mb-4">
                AI-POWERED README GENERATOR
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                <span className="block">Stop wasting hours</span>
                <span className="block bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600 text-transparent bg-clip-text">on README files</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Most developers hate writing documentation. QuickReadme analyzes your GitHub repo and creates professional READMEs in seconds, helping your projects get noticed and attract more contributors.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md mb-6">
                <Link 
                  href="/generator" 
                  onClick={handleGenerateClick}
                  className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-blue-500/25 flex-1 sm:flex-initial text-center"
                >
                  Generate
                </Link>
                <button 
                  onClick={() => {
                    const featuresSection = document.getElementById('features');
                    if (featuresSection) {
                      featuresSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="w-full sm:w-auto px-6 py-3 bg-gray-800 rounded-lg text-lg font-semibold hover:bg-gray-700 transition-all transform hover:scale-105 flex-1 sm:flex-initial text-center"
                >
                  See Features
                </button>
              </div>
              <div className="flex items-center text-sm text-gray-400">
                <svg className="h-5 w-5 mr-2 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>GitHub sign-in required to prevent bots and ensure quality.</span>
              </div>
            </div>
            
            {/* Right Column - Video (2/5 width) */}
            <div className="lg:col-span-2 relative">
              <div className="relative w-full overflow-hidden rounded-xl shadow-xl border border-gray-700 aspect-video video-placeholder" 
                   onClick={() => {
                     // This function would open a video modal or start playing the video
                     // For now, we'll just show the auth modal if user is not logged in
                     if (!session) {
                       setShowAuthModal(true);
                     } else {
                       // If you have a real video URL, you could open it here
                       window.open('https://www.youtube.com/watch?v=your-video-id', '_blank');
                     }
                   }}>
                {/* Replace 'your-video-id' with your actual YouTube video ID */}
                <div className="relative pb-[56.25%] h-0 overflow-hidden max-w-full">
                  {/* Comment out the iframe and uncomment when you have a real video */}
                  {/* 
                  <iframe 
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/your-video-id" 
                    title="QuickReadme Demo" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  ></iframe>
                  */}
                  
                  {/* Video Placeholder - Replace this with your actual video when ready */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-900/50 to-purple-900/50 flex items-center justify-center p-4">
                    <div className="text-center">
                      <div className="w-14 h-14 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-3 backdrop-blur-sm border border-white/30 video-play-button">
                        <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-bold mb-1">Watch Demo</h3>
                      <p className="text-gray-300 text-sm mb-0">
                        See how it works in 1 minute
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {/* 10K+ READMEs */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/10 text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-300 to-blue-500 text-transparent bg-clip-text mb-1 flex justify-center items-center h-16">
                <AnimatedCounter endValue={10} suffix="K+" startValue={0} />
              </div>
              <div className="uppercase tracking-wider text-sm text-gray-400 font-medium">READMEs Generated</div>
            </div>
            
            {/* 4.9/5 Rating */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-purple-500 transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/10 text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-300 to-purple-500 text-transparent bg-clip-text mb-1 flex justify-center items-center h-16">
                <AnimatedCounter endValue={4.9} suffix="/5" startValue={0} duration={1500} />
              </div>
              <div className="uppercase tracking-wider text-sm text-gray-400 font-medium">User Rating</div>
              <div className="flex justify-center mt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className={`w-4 h-4 ${star <= 5 ? 'text-yellow-400' : 'text-gray-600'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
            
            {/* 98% Success */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-green-500 transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-green-500/10 text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-300 to-green-500 text-transparent bg-clip-text mb-1 flex justify-center items-center h-16">
                <AnimatedCounter endValue={98} suffix="%" startValue={0} duration={1700} />
              </div>
              <div className="uppercase tracking-wider text-sm text-gray-400 font-medium">Success Rate</div>
              <div className="w-12 h-1.5 bg-gray-700 rounded-full mx-auto mt-2">
                <div className="h-1.5 bg-green-500 rounded-full" style={{ width: '98%' }}></div>
              </div>
            </div>
            
            {/* 24/7 Support */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-amber-500 transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-amber-500/10 text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-300 to-amber-500 text-transparent bg-clip-text mb-1 flex justify-center items-center h-16">
                24/7
              </div>
              <div className="uppercase tracking-wider text-sm text-gray-400 font-medium">AI Support</div>
              <div className="flex justify-center mt-1">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-6">
            Everything You Need for a Perfect README
          </h2>
          <p className="text-center text-gray-300 mb-10 max-w-3xl mx-auto">
            Create professional READMEs for your GitHub projects quickly and easily. 
            <span className="text-blue-400"> GitHub sign-in required to prevent bots and ensure quality.</span>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-all">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-bold mb-2">AI-Powered Generation</h3>
              <p className="text-gray-400">
                Our advanced AI analyzes your repository and generates a professional README in seconds.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-all">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-bold mb-2">Beautiful Templates</h3>
              <p className="text-gray-400">
                Choose from multiple stunning templates designed to showcase your project perfectly.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-all">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-2">Lightning Fast</h3>
              <p className="text-gray-400">
                Generate and customize your README in minutes, not hours. Time is precious!
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-all">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-bold mb-2">Secure & Private</h3>
              <p className="text-gray-400">
                Your repository data is processed securely and never stored permanently.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-all">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-bold mb-2">Mobile Friendly</h3>
              <p className="text-gray-400">
                Create and edit READMEs on any device with our responsive interface.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-all">
              <div className="text-4xl mb-4">🔄</div>
              <h3 className="text-xl font-bold mb-2">Easy Updates</h3>
              <p className="text-gray-400">
                Keep your README up to date with our intuitive editor and version control.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 md:px-8 bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Three Simple Steps to a Perfect README
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">1️⃣</div>
              <h3 className="text-xl font-bold mb-2">Connect Your Repo</h3>
              <p className="text-gray-400">
                Link your GitHub repository or paste your repository details
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">2️⃣</div>
              <h3 className="text-xl font-bold mb-2">AI Generation</h3>
              <p className="text-gray-400">
                Our AI analyzes your code and generates a professional README
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">3️⃣</div>
              <h3 className="text-xl font-bold mb-2">Customize & Export</h3>
              <p className="text-gray-400">
                Fine-tune your README and export it to your repository
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-24 px-4 md:px-8 bg-gradient-to-r from-blue-900/20 via-purple-900/20 to-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full text-blue-400 font-medium text-sm mb-4">
              TESTIMONIALS
            </span>
            <h2 className="text-4xl font-bold mb-4">
              What Our Users Say
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Join thousands of developers who have transformed their repositories with QuickReadme
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Review 1 */}
            <div className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-8 border border-gray-700 hover:border-blue-500 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-blue-500/10 relative">
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full w-8 h-8 flex items-center justify-center shadow-lg text-white">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
                </svg>
              </div>
              
              <div className="flex items-center mb-6">
                <img 
                  src="https://i.pravatar.cc/100?img=1" 
                  alt="User avatar" 
                  className="w-12 h-12 rounded-full border-2 border-blue-500"
                />
                <div className="ml-4">
                  <h4 className="font-bold text-lg">Sarah Johnson</h4>
                  <p className="text-gray-400 text-sm">Full Stack Developer</p>
                </div>
              </div>
              
              <div className="mb-4 flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              <p className="text-gray-300 mb-4">
                "QuickReadme saved me hours of documentation work. The AI-generated READMEs are professional and well-structured. I use it for all my projects now!"
              </p>
              
              <div className="text-blue-400 text-sm font-medium">
                Used for 15+ repositories
              </div>
            </div>
            
            {/* Review 2 */}
            <div className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-8 border border-gray-700 hover:border-purple-500 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-purple-500/10 relative mt-6 md:mt-0">
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full w-8 h-8 flex items-center justify-center shadow-lg text-white">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
                </svg>
              </div>
              
              <div className="flex items-center mb-6">
                <img 
                  src="https://i.pravatar.cc/100?img=12" 
                  alt="User avatar" 
                  className="w-12 h-12 rounded-full border-2 border-purple-500"
                />
                <div className="ml-4">
                  <h4 className="font-bold text-lg">Daniel Chen</h4>
                  <p className="text-gray-400 text-sm">Open Source Contributor</p>
                </div>
              </div>
              
              <div className="mb-4 flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              <p className="text-gray-300 mb-4">
                "The premium templates are worth every penny! My projects look so much more professional now, and I've noticed increased engagement from potential contributors."
              </p>
              
              <div className="text-purple-400 text-sm font-medium">
                Premium user since 2023
              </div>
            </div>
            
            {/* Review 3 */}
            <div className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-8 border border-gray-700 hover:border-green-500 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-green-500/10 relative mt-6 lg:mt-0">
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full w-8 h-8 flex items-center justify-center shadow-lg text-white">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
                </svg>
              </div>
              
              <div className="flex items-center mb-6">
                <img 
                  src="https://i.pravatar.cc/100?img=5" 
                  alt="User avatar" 
                  className="w-12 h-12 rounded-full border-2 border-green-500"
                />
                <div className="ml-4">
                  <h4 className="font-bold text-lg">Emma Rodriguez</h4>
                  <p className="text-gray-400 text-sm">Frontend Engineer</p>
                </div>
              </div>
              
              <div className="mb-4 flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className={`w-5 h-5 ${star <= 4 ? 'text-yellow-400' : 'text-gray-600'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              <p className="text-gray-300 mb-4">
                "QuickReadme understands exactly what makes a good documentation. The templates are visually appealing and well-organized. Would recommend to any developer!"
              </p>
              
              <div className="text-green-400 text-sm font-medium">
                Recommended to 8 colleagues
              </div>
            </div>
          </div>

          {/* Review Animation - Improved Scrolling Testimonials */}
          <div className="mt-16 relative">
            <div className="testimonial-container w-full max-w-full md:max-w-4xl mx-auto py-4 px-1">
              <div className="testimonial-scroll">
                {/* First set of testimonials */}
                {[
                  "Amazing tool!", 
                  "Saved me hours of work", 
                  "Best README generator", 
                  "Worth every penny", 
                  "So easy to use",
                  "Professional results", 
                  "Perfect documentation",
                  "Game changer for my repos",
                  "Beautiful templates",
                  "Clean code"
                ].map((text, index) => (
                  <div 
                    key={index} 
                    className="testimonial-item flex-shrink-0 inline-flex items-center justify-center px-4 py-2 mx-2 rounded-full bg-gradient-to-r from-blue-900/40 to-purple-900/40 border border-blue-800/50 shadow-lg"
                  >
                    <span className="mr-2 text-yellow-400">★</span>
                    <span className="text-white font-medium whitespace-nowrap">{text}</span>
                  </div>
                ))}
                
                {/* Duplicate set for continuous animation */}
                {[
                  "Amazing tool!", 
                  "Saved me hours of work", 
                  "Best README generator", 
                  "Worth every penny", 
                  "So easy to use",
                  "Professional results", 
                  "Perfect documentation",
                  "Game changer for my repos",
                  "Beautiful templates",
                  "Clean code"
                ].map((text, index) => (
                  <div 
                    key={`dup-${index}`} 
                    className="testimonial-item flex-shrink-0 inline-flex items-center justify-center px-4 py-2 mx-2 rounded-full bg-gradient-to-r from-blue-900/40 to-purple-900/40 border border-blue-800/50 shadow-lg"
                  >
                    <span className="mr-2 text-yellow-400">★</span>
                    <span className="text-white font-medium whitespace-nowrap">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 md:px-8 bg-gradient-to-r from-gray-900 via-indigo-900/20 to-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full text-blue-400 font-medium text-sm mb-4">
              PRICING PLANS
            </span>
            <h2 className="text-4xl font-bold mb-4">
              Choose Your Perfect Plan
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Unlock premium features and templates to create the most impressive READMEs for your projects
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Monthly Plan */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-xl overflow-hidden border border-gray-700 hover:border-blue-500 transition-all transform hover:scale-105 duration-300 flex flex-col">
              <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 p-6">
                <h3 className="text-2xl font-bold text-center">Monthly</h3>
                <div className="flex justify-center items-baseline mt-4">
                  <span className="text-gray-400 mr-1">$</span>
                  <span className="text-5xl font-extrabold">5</span>
                  <span className="text-gray-400 ml-2">/month</span>
                </div>
              </div>
              
              <div className="p-6 flex-grow">
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-blue-400 mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Access to all premium templates</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-blue-400 mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Unlimited README generations</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-blue-400 mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Priority support</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-blue-400 mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Cancel anytime</span>
                  </li>
                </ul>
              </div>
              
              <div className="p-6 pt-0">
                <CheckoutButton 
                  planType="monthly"
                  className="w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-600/30 transform hover:translate-y-[-2px]"
                >
                  Get Started
                </CheckoutButton>
                <p className="text-xs text-center text-gray-500 mt-3">Billed monthly, cancel anytime</p>
              </div>
            </div>
            
            {/* Lifetime Plan */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-xl overflow-hidden border border-amber-700 relative flex flex-col transform hover:scale-105 transition-all duration-300 z-10">
              {/* Popular tag */}
              <div className="absolute -top-4 -right-4 z-20">
                <div className="bg-gradient-to-r from-amber-500 to-yellow-500 text-black text-xs font-bold px-6 py-1 rounded-full shadow-lg transform rotate-12 animate-pulse">
                  BEST VALUE
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/40 p-6">
                <h3 className="text-2xl font-bold text-center">Lifetime</h3>
                <div className="flex justify-center items-baseline mt-4">
                  <span className="text-gray-400 mr-1">$</span>
                  <span className="text-5xl font-extrabold">15</span>
                  <span className="text-gray-300 ml-3 line-through text-base">$30</span>
                </div>
                <div className="text-center mt-1 text-amber-300 text-sm font-medium">One-time payment, lifetime access</div>
              </div>
              
              <div className="p-6 flex-grow">
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-amber-400 mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Everything in monthly plan</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-amber-400 mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="font-medium text-amber-300">Lifetime access to all features</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-amber-400 mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Early access to new templates</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-amber-400 mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Free future updates</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-amber-400 mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="font-medium text-amber-300">Save over $45/year compared to monthly</span>
                  </li>
                </ul>
              </div>
              
              <div className="p-6 pt-0">
                <CheckoutButton 
                  planType="lifetime"
                  className="w-full py-3 bg-gradient-to-r from-amber-500 to-yellow-600 text-black font-bold rounded-lg hover:from-amber-600 hover:to-yellow-700 transition-all shadow-lg shadow-amber-500/20 hover:shadow-amber-600/30 flex items-center justify-center transform hover:translate-y-[-2px]"
                >
                  <span>Get Lifetime Access</span>
                  <svg className="ml-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </CheckoutButton>
                <p className="text-xs text-center text-amber-500/80 mt-3">Limited time offer - 50% off</p>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12 text-gray-400 bg-gray-800/30 max-w-4xl mx-auto p-4 rounded-xl border border-gray-700">
            <p className="flex items-center justify-center">
              <svg className="h-5 w-5 mr-2 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span className="font-medium">30-day money-back guarantee.</span> No questions asked.
            </p>
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-gray-400">Have questions? <a href="mailto:support@quickreadme.com" className="text-blue-400 hover:underline">Contact us</a></p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Transform Your GitHub Profile with <span className="bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600 text-transparent bg-clip-text">QuickReadme</span>?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of developers who are already creating stunning READMEs with our tool.
            Start now and make your repositories stand out!
          </p>
          <Link 
            href="/generator" 
            onClick={handleGenerateClick}
            className="inline-block w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-blue-500/25 max-w-xs mx-auto sm:max-w-none"
          >
            Generate Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-900/50">
        <div className="max-w-6xl mx-auto px-4 md:px-8 text-center text-gray-400">
          <p>© 2024 <span className="bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600 text-transparent bg-clip-text font-medium">QuickReadme</span>. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
