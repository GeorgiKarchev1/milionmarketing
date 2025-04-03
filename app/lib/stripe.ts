import { Stripe } from 'stripe';

// Check if Stripe API key is available
const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

// Create a mock/dummy Stripe instance for development when no API key is provided
let stripe: Stripe;

if (!stripeSecretKey) {
  console.warn('⚠️ No Stripe API key found. Using mock Stripe implementation.');
  
  // Create a mock implementation for development
  const mockStripe = {
    checkout: {
      sessions: {
        create: async () => ({
          id: 'mock_session_id',
          url: 'https://checkout.stripe.com/mock-session',
        }),
      },
    },
    webhooks: {
      constructEvent: () => ({
        type: 'mock.event',
        data: { object: {} },
      }),
    },
  };
  
  // Cast the mock to Stripe type
  stripe = mockStripe as unknown as Stripe;
} else {
  // Initialize real Stripe with secret key
  stripe = new Stripe(stripeSecretKey, {
    apiVersion: '2025-03-31.basil' as any,
  });
}

// Define product prices - use NEXT_PUBLIC_ for client access
export const STRIPE_PRICES = {
  MONTHLY: process.env.NEXT_PUBLIC_STRIPE_PRICE_MONTHLY || process.env.STRIPE_PRICE_MONTHLY || 'price_monthly',
  LIFETIME: process.env.NEXT_PUBLIC_STRIPE_PRICE_LIFETIME || process.env.STRIPE_PRICE_LIFETIME || 'price_lifetime'
};

// Define subscription types
export type SubscriptionType = 'monthly' | 'lifetime';

// Helper function to format prices
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
};

export default stripe; 