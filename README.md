# Stripe Payment Integration with Next.js

This project demonstrates a secure Stripe payment integration with Next.js using the App Router.

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy the `.env.local` file and add your Stripe API keys:

```env
STRIPE_SECRET_KEY=sk_test_your_secret_key_here
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Get your Stripe keys:**
- API Keys: https://dashboard.stripe.com/test/apikeys
- Webhook Secret: https://dashboard.stripe.com/test/webhooks (after creating a webhook endpoint)

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Test with Stripe Test Cards

Use these test card numbers in Stripe Checkout:

- **Success**: 4242 4242 4242 4242
- **Requires authentication**: 4000 0025 0000 3155
- **Declined**: 4000 0000 0000 9995

Use any future expiration date, any 3-digit CVC, and any postal code.

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── checkout/          # Checkout session creation
│   │   └── webhooks/stripe/   # Webhook handler
│   ├── success/               # Payment success page
│   ├── cancel/                # Payment cancellation page
│   └── page.tsx               # Home page
├── components/
│   └── PaymentButton.tsx      # Payment trigger component
├── lib/
│   └── stripe.ts              # Stripe configuration
└── __tests__/                 # Test files
```

## Testing

Run tests:

```bash
npm test
```

## Webhook Testing

To test webhooks locally, use the Stripe CLI:

1. Install Stripe CLI: https://stripe.com/docs/stripe-cli
2. Login: `stripe login`
3. Forward webhooks: `stripe listen --forward-to localhost:3000/api/webhooks/stripe`
4. Copy the webhook signing secret to your `.env.local` file

## Security Notes

- Never commit `.env.local` to version control
- Secret keys are only used server-side in API routes
- All payment data is handled by Stripe (PCI compliant)
- Webhook signatures are verified before processing events

## Learn More

- [Stripe Documentation](https://stripe.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Stripe Testing](https://stripe.com/docs/testing)
