import { stripe } from '@/lib/stripe'
import Link from 'next/link'

interface SuccessPageProps {
  searchParams: { session_id?: string }
}

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const sessionId = searchParams.session_id

  if (!sessionId) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-24">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-red-600">Invalid Session</h1>
          <p className="text-lg text-gray-600 mb-8">
            No session ID provided. Please try again.
          </p>
          <Link
            href="/"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Return Home
          </Link>
        </div>
      </main>
    )
  }

  let session
  try {
    session = await stripe.checkout.sessions.retrieve(sessionId)
  } catch (error) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-24">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-red-600">Session Not Found</h1>
          <p className="text-lg text-gray-600 mb-8">
            Unable to retrieve session details. The session may have expired.
          </p>
          <Link
            href="/"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Return Home
          </Link>
        </div>
      </main>
    )
  }

  const amountTotal = session.amount_total ? session.amount_total / 100 : 0
  const currency = session.currency?.toUpperCase() || 'USD'

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center max-w-2xl">
        <div className="mb-8">
          <svg
            className="w-24 h-24 mx-auto text-green-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        <h1 className="text-4xl font-bold mb-4 text-green-600">Payment Successful!</h1>
        
        <p className="text-lg text-gray-600 mb-8">
          Thank you for your payment. Your transaction has been completed successfully.
        </p>

        <div className="bg-gray-100 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Transaction Details</h2>
          <div className="space-y-2 text-left">
            <div className="flex justify-between">
              <span className="text-gray-600">Amount:</span>
              <span className="font-semibold">
                {currency} {amountTotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <span className="font-semibold text-green-600">
                {session.payment_status === 'paid' ? 'Paid' : session.payment_status}
              </span>
            </div>
            {session.customer_email && (
              <div className="flex justify-between">
                <span className="text-gray-600">Email:</span>
                <span className="font-semibold">{session.customer_email}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-600">Session ID:</span>
              <span className="font-mono text-sm">{sessionId}</span>
            </div>
          </div>
        </div>

        <Link
          href="/"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition inline-block"
        >
          Return Home
        </Link>
      </div>
    </main>
  )
}
