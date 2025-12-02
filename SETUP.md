# Stripe Payment Integration - Setup Guide

## Quick Start

### 1. Get Your Stripe API Keys

1. Go to [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys)
2. Copy your **Publishable key** (starts with `pk_test_`)
3. Copy your **Secret key** (starts with `sk_test_`)

### 2. Configure Environment Variables

Open `.env.local` and replace the placeholder values:

```env
STRIPE_SECRET_KEY=sk_test_YOUR_ACTUAL_SECRET_KEY
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_YOUR_ACTUAL_PUBLISHABLE_KEY
STRIPE_WEBHOOK_SECRET=whsec_YOUR_WEBHOOK_SECRET
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the payment page.

### 4. Test the Payment Flow

Use Stripe's test card numbers:

- **Success**: `4242 4242 4242 4242`
- **Requires 3D Secure**: `4000 0025 0000 3155`
- **Declined**: `4000 0000 0000 9995`

Use any:
- Future expiration date (e.g., 12/34)
- 3-digit CVC (e.g., 123)
- Postal code (e.g., 12345)

### 5. Set Up Webhooks (Optional for Local Testing)

#### Using Stripe CLI (Recommended)

1. Install Stripe CLI: https://stripe.com/docs/stripe-cli
2. Login: `stripe login`
3. Forward webhooks to your local server:
   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```
4. Copy the webhook signing secret (starts with `whsec_`) to your `.env.local`

#### Using Stripe Dashboard

1. Go to [Stripe Webhooks](https://dashboard.stripe.com/test/webhooks)
2. Click "Add endpoint"
3. Enter your webhook URL (for production): `https://yourdomain.com/api/webhooks/stripe`
4. Select events to listen to:
   - `checkout.session.completed`
   - `charge.refunded`
5. Copy the webhook signing secret to your `.env.local`

## What's Implemented

✅ **Stripe Configuration Module** (`lib/stripe.ts`)
- Server-side Stripe instance
- Environment validation
- Test mode detection

✅ **Checkout API Route** (`app/api/checkout/route.ts`)
- Creates Stripe Checkout Sessions
- Validates payment parameters
- Handles errors gracefully

✅ **Webhook Handler** (`app/api/webhooks/stripe/route.ts`)
- Verifies webhook signatures
- Processes payment events
- Handles refunds

✅ **Success Page** (`app/success/page.tsx`)
- Displays payment confirmation
- Shows transaction details
- Retrieves session from Stripe

✅ **Cancel Page** (`app/cancel/page.tsx`)
- Handles cancelled payments
- Provides retry option

✅ **Payment Button Component** (`components/PaymentButton.tsx`)
- Client-side payment trigger
- Loading states
- Error handling

## Security Features

🔒 **API Key Protection**
- Secret keys only used server-side
- Environment variables for configuration
- Validation on startup

🔒 **Webhook Security**
- Signature verification
- Prevents unauthorized events

🔒 **PCI Compliance**
- No card data stored
- Stripe-hosted checkout
- HTTPS enforced

## Next Steps

1. **Add Business Logic**: Update webhook handler to process orders
2. **Customize UI**: Modify payment button and pages to match your brand
3. **Add Products**: Create dynamic product listings
4. **Enable Subscriptions**: Implement recurring payments (Task 10)
5. **Add Tests**: Write property-based tests (Tasks 2.1, 3.1, 3.2, etc.)

## Troubleshooting

### "Missing environment variable" error
- Make sure `.env.local` exists and has all required variables
- Restart the dev server after changing environment variables

### Webhook signature verification fails
- Ensure `STRIPE_WEBHOOK_SECRET` matches your webhook endpoint
- Use Stripe CLI for local testing

### Payment redirects to wrong URL
- Check `NEXT_PUBLIC_APP_URL` in `.env.local`
- Ensure it matches your actual domain

## Resources

- [Stripe Documentation](https://stripe.com/docs)
- [Stripe Testing](https://stripe.com/docs/testing)
- [Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
