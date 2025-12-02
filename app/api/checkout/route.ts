import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'

export interface CheckoutRequest {
  amount: number
  currency: string
  metadata?: Record<string, string>
}

export interface CheckoutResponse {
  sessionId: string
}

export interface ErrorResponse {
  error: string
}

export async function POST(request: NextRequest) {
  try {
    const body: CheckoutRequest = await request.json()
    const { amount, currency, metadata } = body

    // Validate required parameters
    if (amount === undefined || amount === null) {
      return NextResponse.json(
        { error: 'Amount is required' } as ErrorResponse,
        { status: 400 }
      )
    }

    if (!currency) {
      return NextResponse.json(
        { error: 'Currency is required' } as ErrorResponse,
        { status: 400 }
      )
    }

    // Validate amount is greater than zero
    if (amount <= 0) {
      return NextResponse.json(
        { error: 'Amount must be greater than zero' } as ErrorResponse,
        { status: 400 }
      )
    }

    // Get the app URL from environment
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: currency.toLowerCase(),
            product_data: {
              name: 'Payment',
            },
            unit_amount: amount,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${appUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/cancel`,
      metadata: metadata || {},
    })

    return NextResponse.json(
      { sessionId: session.id } as CheckoutResponse,
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Checkout session creation error:', error)
    
    return NextResponse.json(
      { error: error.message || 'Failed to create checkout session' } as ErrorResponse,
      { status: 500 }
    )
  }
}
