'use client';

import { useSession, signIn } from 'next-auth/react';
import { useState } from 'react';
import { SpinnerCircular } from 'spinners-react';
import { STRIPE_PRICES } from '@/app/lib/stripe';
import { usePremium } from './ReadmeGenerator';

interface CheckoutButtonProps {
  planType: 'monthly' | 'lifetime';
  className?: string;
  children: React.ReactNode;
}

export default function CheckoutButton({ planType, className, children }: CheckoutButtonProps) {
  const { data: session } = useSession();
  const { isPremium } = usePremium();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async () => {
    if (!session) {
      signIn('github', { prompt: 'login', callbackUrl: '/' });
      return;
    }

    // If user already has premium access, show a message
    if (isPremium) {
      setError("You already have premium access!");
      setTimeout(() => setError(null), 3000);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const priceId = planType === 'monthly' 
        ? STRIPE_PRICES.MONTHLY
        : STRIPE_PRICES.LIFETIME;

      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priceId,
          planType,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Checkout failed');
      }

      // Redirect to Stripe checkout
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error('No checkout URL returned');
      }
    } catch (err: any) {
      console.error('Checkout error:', err);
      setError(err.message || 'Failed to create checkout session');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <button
        onClick={handleCheckout}
        disabled={isLoading || isPremium}
        className={`relative ${className} ${isPremium ? 'opacity-60 cursor-not-allowed' : ''}`}
      >
        {isLoading ? (
          <div className="flex items-center justify-center">
            <SpinnerCircular size={24} color="currentColor" secondaryColor="rgba(255,255,255,0.2)" />
            <span className="ml-2">Processing...</span>
          </div>
        ) : isPremium ? (
          "Already Premium"
        ) : (
          children
        )}
      </button>
      {error && (
        <div className="mt-2 text-red-500 text-sm text-center">{error}</div>
      )}
    </div>
  );
} 