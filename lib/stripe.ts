import Stripe from 'stripe'

/**
 * Validates that all required Stripe configuration is present
 * Throws descriptive errors if any required environment variables are missing
 */
export function validateStripeConfig(): void {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error(
      'Missing STRIPE_SECRET_KEY environment variable. ' +
      'Please add it to your .env.local file. ' +
      'Get your key from: https://dashboard.stripe.com/test/apikeys'
    )
  }

  if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
    throw new Error(
      'Missing NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY environment variable. ' +
      'Please add it to your .env.local file. ' +
      'Get your key from: https://dashboard.stripe.com/test/apikeys'
    )
  }

  if (!process.env.STRIPE_WEBHOOK_SECRET) {
    throw new Error(
      'Missing STRIPE_WEBHOOK_SECRET environment variable. ' +
      'Please add it to your .env.local file. ' +
      'Get your secret from: https://dashboard.stripe.com/test/webhooks'
    )
  }

  if (!process.env.NEXT_PUBLIC_APP_URL) {
    throw new Error(
      'Missing NEXT_PUBLIC_APP_URL environment variable. ' +
      'Please add it to your .env.local file (e.g., http://localhost:3000)'
    )
  }
}

// Validate configuration on module load
validateStripeConfig()

/**
 * Server-side Stripe instance
 * Only use this in API routes and server components
 */
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-11-20.acacia',
  typescript: true,
})

/**
 * Client-side publishable key
 * Safe to expose in client-side code
 */
export const stripePublishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!

/**
 * Detect if we're running in test mode based on API key prefix
 */
export const isTestMode = process.env.STRIPE_SECRET_KEY!.startsWith('sk_test_')
