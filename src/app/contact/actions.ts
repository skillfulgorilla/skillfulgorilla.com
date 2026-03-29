'use server'

import { MailJunky } from '@mailjunky/sdk'

const client = new MailJunky({
  apiKey: process.env.MAILJUNKY_API_KEY!,
})

export async function sendContactEmail(formData: FormData) {
  // Honeypot check - if filled, silently reject (likely a bot)
  const honeypot = formData.get('website') as string
  if (honeypot) {
    // Return success to not tip off bots, but don't actually send
    return { success: true }
  }

  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const company = formData.get('company') as string
  const phone = formData.get('phone') as string
  const message = formData.get('message') as string

  if (!name || !email || !message) {
    return { success: false, error: 'Name, email, and message are required' }
  }

  try {
    await client.emails.send({
      from: 'hello@skillfulgorilla.com',
      to: 'stevie@skillfulgorilla.com',
      subject: `Contact form: ${name}`,
      html: `
        <h2>New contact form submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        ${company ? `<p><strong>Company:</strong> ${company}</p>` : ''}
        ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
        <hr />
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br />')}</p>
      `,
    })

    return { success: true }
  } catch (error) {
    console.error('Failed to send email:', error)
    return { success: false, error: 'Failed to send message' }
  }
}
