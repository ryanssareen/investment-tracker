// Brevo API client for sending emails
// This is used server-side only

interface SendEmailParams {
  to: string
  subject: string
  htmlContent: string
  textContent?: string
}

export async function sendEmail({ to, subject, htmlContent, textContent }: SendEmailParams) {
  const apiKey = process.env.BREVO_API_KEY
  const senderEmail = process.env.BREVO_SENDER_EMAIL

  if (!apiKey || !senderEmail) {
    throw new Error('Brevo API key or sender email not configured')
  }

  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'accept': 'application/json',
      'api-key': apiKey,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      sender: {
        email: senderEmail,
        name: 'Investment Tracker',
      },
      to: [{ email: to }],
      subject,
      htmlContent,
      textContent: textContent || htmlContent.replace(/<[^>]*>/g, ''),
    }),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || 'Failed to send email')
  }

  return response.json()
}

export function generatePasswordResetEmail(resetLink: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="font-family: system-ui, -apple-system, sans-serif; padding: 20px; background-color: #0f172a; color: #f8fafc;">
      <div style="max-width: 600px; margin: 0 auto; background-color: #1e293b; border-radius: 8px; padding: 32px;">
        <h1 style="color: #10b981; margin-bottom: 24px;">Reset Your Password</h1>
        <p style="margin-bottom: 16px; color: #cbd5e1;">
          You requested to reset your password for Investment Tracker. Click the button below to set a new password:
        </p>
        <a href="${resetLink}"
           style="display: inline-block; background-color: #10b981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600;">
          Reset Password
        </a>
        <p style="margin-top: 24px; color: #94a3b8; font-size: 14px;">
          If you didn't request this, you can safely ignore this email.
        </p>
        <p style="margin-top: 16px; color: #64748b; font-size: 12px;">
          This link will expire in 1 hour.
        </p>
      </div>
    </body>
    </html>
  `
}
