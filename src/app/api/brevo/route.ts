import { NextRequest, NextResponse } from 'next/server'
import { sendEmail, generatePasswordResetEmail } from '@/lib/brevo'

export async function POST(request: NextRequest) {
  try {
    const { type, email, resetLink } = await request.json()

    if (type === 'password-reset') {
      if (!email || !resetLink) {
        return NextResponse.json(
          { error: 'Email and reset link are required' },
          { status: 400 }
        )
      }

      await sendEmail({
        to: email,
        subject: 'Reset Your Investment Tracker Password',
        htmlContent: generatePasswordResetEmail(resetLink),
      })

      return NextResponse.json({ success: true })
    }

    return NextResponse.json(
      { error: 'Invalid email type' },
      { status: 400 }
    )
  } catch (error: any) {
    console.error('Brevo API error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to send email' },
      { status: 500 }
    )
  }
}
