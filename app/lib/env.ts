// Environment variable helper with fallbacks for build-time
export const env = {
  // OpenAI API
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || 'sk-placeholder-for-build',
  
  // Auth
  NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET || 'placeholder-secret-for-build',
  NEXTAUTH_URL: process.env.NEXTAUTH_URL || 'http://localhost:3000',
  
  // GitHub
  GITHUB_ID: process.env.GITHUB_ID || 'placeholder-id',
  GITHUB_SECRET: process.env.GITHUB_SECRET || 'placeholder-secret',
  
  // Stripe
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder',
  STRIPE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder',
  
  // Helper to check if we're in development mode
  isDev: process.env.NODE_ENV === 'development',
  
  // Helper to check if we're in production mode
  isProd: process.env.NODE_ENV === 'production',
}; 