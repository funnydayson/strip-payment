import PaymentButton from '@/components/PaymentButton'
import { isTestMode } from '@/lib/stripe'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center max-w-2xl">
        {isTestMode && (
          <div className="mb-6 bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded-lg">
            <p className="font-semibold">🧪 Test Mode</p>
            <p className="text-sm">Use test card: 4242 4242 4242 4242</p>
          </div>
        )}

        <h1 className="text-4xl font-bold mb-4">Stripe Payment Integration</h1>
        <p className="text-lg text-gray-600 mb-8">
          Secure payment processing with Next.js and Stripe
        </p>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Sample Product</h2>
          <p className="text-gray-600 mb-6">
            This is a demo payment integration. Click the button below to test the checkout flow.
          </p>
          
          <div className="mb-6">
            <div className="text-3xl font-bold text-blue-600">$29.99</div>
            <div className="text-sm text-gray-500">One-time payment</div>
          </div>

          <PaymentButton
            amount={2999} // Amount in cents
            currency="usd"
          />
        </div>

        <div className="text-sm text-gray-500">
          <p>Powered by Stripe • Secure checkout</p>
        </div>
      </div>
    </main>
  )
}
