import { NextRequest, NextResponse } from 'next/server';
import stripe from '@/app/lib/stripe';
import { Stripe } from 'stripe';

// This is your Stripe webhook secret for testing your endpoint locally
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('stripe-signature') || '';

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err: any) {
      console.error(`⚠️  Webhook signature verification failed.`, err.message);
      return NextResponse.json({ error: err.message }, { status: 400 });
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed':
        const session = event.data.object as Stripe.Checkout.Session;
        
        // Extract customer information
        const customerId = session.customer as string;
        const customerEmail = session.customer_email;
        const metadata = session.metadata || {};
        
        console.log(`💰 Payment succeeded for ${customerEmail}!`);
        console.log(`Metadata: ${JSON.stringify(metadata)}`);

        // Here you would typically:
        // 1. Verify the payment details
        // 2. Update your database with the premium status for this user
        // 3. Update any usage limits for the customer

        // Return a success response
        return NextResponse.json({ received: true });
        
      case 'invoice.paid':
        // Handle successful recurring payment
        const invoice = event.data.object as Stripe.Invoice;
        console.log(`Invoice paid: ${invoice.id}`);
        return NextResponse.json({ received: true });
        
      case 'invoice.payment_failed':
        // Handle failed recurring payment
        const failedInvoice = event.data.object as Stripe.Invoice;
        console.log(`Invoice payment failed: ${failedInvoice.id}`);
        return NextResponse.json({ received: true });
        
      case 'customer.subscription.deleted':
        // Handle subscription cancellation
        const subscription = event.data.object as Stripe.Subscription;
        console.log(`Subscription cancelled: ${subscription.id}`);
        return NextResponse.json({ received: true });
        
      default:
        console.log(`Unhandled event type: ${event.type}`);
        return NextResponse.json({ received: true });
    }
  } catch (err: any) {
    console.error(`❌ Error in webhook handler: ${err.message}`);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Next.js API config for Stripe webhooks
export const config = {
  api: {
    bodyParser: false,
  },
}; 