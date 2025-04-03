import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import NextAuth, { DefaultSession, Session } from 'next-auth';
import GithubProvider from 'next-auth/providers/github';
import stripe, { STRIPE_PRICES } from '@/app/lib/stripe';
import { JWT } from 'next-auth/jwt';

// Extend the session type to include accessToken
declare module 'next-auth' {
  interface Session extends DefaultSession {
    accessToken?: string;
  }
}

// Re-use the same NextAuth configuration
const authConfig = {
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID || "",
      clientSecret: process.env.GITHUB_SECRET || "",
      authorization: {
        params: {
          scope: "read:user user:email repo",
        },
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, account }: { token: JWT; account: any }) {
      if (account) {
        token.accessToken = account.access_token;
      }
      return token;
    },
    async session({ session, token }: { session: Session; token: JWT }) {
      session.accessToken = token.accessToken as string;
      return session;
    },
  },
};

export async function POST(request: NextRequest) {
  try {
    // Get the current session
    const session = await getServerSession(authConfig);

    if (!session || !session.user || !session.user.email) {
      return NextResponse.json(
        { error: 'You must be logged in to create a checkout session' },
        { status: 401 }
      );
    }

    // Get the request body
    const { priceId, planType } = await request.json();

    // Make sure price ID is valid
    if (!priceId || (priceId !== STRIPE_PRICES.MONTHLY && priceId !== STRIPE_PRICES.LIFETIME)) {
      return NextResponse.json(
        { error: 'Invalid price ID' },
        { status: 400 }
      );
    }

    // Get the base URL for success and cancel URLs
    const origin = request.headers.get('origin') || 'http://localhost:3000';

    // Create a checkout session
    const checkoutSession = await stripe.checkout.sessions.create({
      customer_email: session.user.email,
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: planType === 'lifetime' ? 'payment' : 'subscription',
      success_url: `${origin}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/#pricing`,
      metadata: {
        userId: session.user.email,
        planType,
      },
    });

    // Return the session URL
    return NextResponse.json({ 
      sessionId: checkoutSession.id,
      url: checkoutSession.url 
    });
  } catch (error: any) {
    console.error('Error creating checkout session:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create checkout session' },
      { status: 500 }
    );
  }
} 