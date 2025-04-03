'use client';

import Link from 'next/link';
import { useSession, signIn } from 'next-auth/react';
import { useState } from 'react';

export default function PricingPage() {
  const { data: session } = useSession();
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('yearly');
  
  const plans = [
    {
      name: 'Free',
      description: 'Basic README generation for personal projects',
      price: { monthly: 0, yearly: 0 },
      features: [
        'Basic templates (3)',
        'GitHub repository analysis',
        'Simple README structure',
        'Basic markdown support',
      ],
      limitations: [
        'Limited to 5 READMEs per month',
        'No premium templates',
        'No custom branding',
      ],
      cta: 'Get Started',
      highlighted: false,
    },
    {
      name: 'Premium',
      description: 'Advanced README features for developers',
      price: { monthly: 5.99, yearly: 49.99 },
      features: [
        'All Free features',
        'All templates (6+)',
        'Premium templates',
        'Advanced styling options',
        'Priority support',
        'Unlimited READMEs',
        'No watermarks',
        'Custom sections',
      ],
      limitations: [],
      cta: session ? 'Current Plan' : 'Upgrade Now',
      highlighted: true,
    },
    {
      name: 'Team',
      description: 'Enhanced collaboration for teams',
      price: { monthly: 12.99, yearly: 129.99 },
      features: [
        'All Premium features',
        'Team member access (5)',
        'Custom branding',
        'White-label READMEs',
        'Multiple integrations',
        'Analytics dashboard',
        'API access',
      ],
      limitations: [],
      cta: 'Contact Sales',
      highlighted: false,
    },
  ];

  return (
    <main className="flex min-h-screen flex-col items-center py-24 px-4">
      <div className="w-full max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            Pricing Plans
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Choose the perfect plan for your README generation needs
          </p>
          
          <div className="flex items-center justify-center mt-8 mb-12">
            <div className="bg-gray-800 p-1 rounded-full">
              <div className="flex">
                <button
                  onClick={() => setBillingPeriod('monthly')}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    billingPeriod === 'monthly'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setBillingPeriod('yearly')}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center ${
                    billingPeriod === 'yearly'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Yearly
                  <span className="ml-2 bg-green-500 text-xs px-2 py-0.5 rounded-full text-white font-bold">
                    Save 30%
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`pricing-card relative rounded-xl overflow-hidden border shadow-xl transition-all ${
                plan.highlighted
                  ? 'border-blue-500 bg-blue-900/20 backdrop-blur-sm transform md:scale-105 z-10'
                  : 'border-gray-700 bg-gray-800/50 backdrop-blur-sm'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 left-0 right-0 bg-blue-600 text-white text-center py-1 text-xs font-bold">
                  MOST POPULAR
                </div>
              )}
              
              <div className={`p-6 ${plan.highlighted ? 'pt-8' : ''}`}>
                <h2 className="text-2xl font-bold text-white mb-2">{plan.name}</h2>
                <p className="text-gray-300 mb-4 h-12">{plan.description}</p>
                
                <div className="mb-6">
                  <div className="flex items-end">
                    <span className="text-4xl font-bold text-white">
                      ${plan.price[billingPeriod].toFixed(2)}
                    </span>
                    {plan.price[billingPeriod] > 0 && (
                      <span className="text-gray-400 ml-2">/{billingPeriod === 'monthly' ? 'mo' : 'yr'}</span>
                    )}
                  </div>
                  {plan.price.monthly === 0 && (
                    <p className="text-gray-400 text-sm mt-1">Free forever</p>
                  )}
                </div>
                
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-400 mb-2">What's included:</h3>
                  <ul className="space-y-2">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="text-green-400 mt-0.5">✓</span>
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {plan.limitations.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-sm font-medium text-gray-400 mb-2">Limitations:</h3>
                    <ul className="space-y-2">
                      {plan.limitations.map((limitation, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <span className="text-red-400 mt-0.5">✗</span>
                          <span className="text-gray-400">{limitation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                <div className="mt-8">
                  {plan.highlighted && plan.name === 'Premium' && !session ? (
                    <button
                      onClick={() => signIn('github')}
                      className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all"
                    >
                      Sign In with GitHub
                    </button>
                  ) : (
                    <Link 
                      href={plan.name === 'Team' ? '/contact' : '/generator'}
                      className={`inline-block w-full text-center py-3 px-4 rounded-lg font-semibold transition-colors ${
                        plan.highlighted
                          ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700'
                          : plan.name === 'Premium' && session
                            ? 'bg-green-600 text-white cursor-default'
                            : 'bg-gray-700 text-white hover:bg-gray-600'
                      }`}
                    >
                      {plan.name === 'Premium' && session ? '✓ Current Plan' : plan.cta}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700 shadow-xl">
          <h2 className="text-2xl font-bold mb-4 text-center">Frequently Asked Questions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">How does the subscription work?</h3>
              <p className="text-gray-300">
                Simply sign in with your GitHub account to upgrade to Premium. You'll immediately get access to all premium templates and features.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Can I cancel anytime?</h3>
              <p className="text-gray-300">
                Yes, you can cancel your subscription at any time. Your premium access will remain until the end of your billing period.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">What payment methods do you accept?</h3>
              <p className="text-gray-300">
                We accept all major credit cards and PayPal for payment.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Do you offer refunds?</h3>
              <p className="text-gray-300">
                We offer a 14-day money-back guarantee if you're not satisfied with our service.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
} 