import { Resend } from 'resend'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u

const MAX_LENGTH = {
  name: 100,
  email: 254,
  subject: 150,
  message: 5000,
}

function readField(body: Record<string, unknown>, key: string) {
  const value = body[key]
  return typeof value === 'string' ? value.trim() : ''
}

function fail(error: string, status = 400) {
  return Response.json({ error }, { status })
}

export async function POST(request: Request): Promise<Response> {
  let body: Record<string, unknown>
  try {
    const parsed: unknown = await request.json()
    if (typeof parsed !== 'object' || parsed === null) {
      return fail('Invalid request.')
    }
    body = parsed as Record<string, unknown>
  } catch {
    return fail('Invalid request.')
  }

  const name = readField(body, 'name')
  const email = readField(body, 'email')
  const subject = readField(body, 'subject')
  const message = readField(body, 'message')

  // Honeypot: only bots fill this hidden field, so fake a success
  if (readField(body, 'company')) {
    return Response.json({ ok: true })
  }

  if (!name || !email || !subject || !message) {
    return fail('Please fill in all fields.')
  }
  if (!EMAIL_PATTERN.test(email)) {
    return fail('Please enter a valid email address.')
  }
  if (!NAME_PATTERN.test(name)) {
    return fail('Please enter a valid name.')
  }
  if (
    name.length > MAX_LENGTH.name ||
    email.length > MAX_LENGTH.email ||
    subject.length > MAX_LENGTH.subject ||
    message.length > MAX_LENGTH.message
  ) {
    return fail('One of the fields is too long.')
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  if (!apiKey || !to) {
    const missing = [!apiKey && 'RESEND_API_KEY', !to && 'CONTACT_TO_EMAIL']
    console.error('Missing env vars:', missing.filter(Boolean).join(', '))
    return fail('Something went wrong. Please try again later.', 500)
  }

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>',
      to,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    })

    if (error) {
      console.error('Resend error:', error)
      return fail('Something went wrong. Please try again later.', 500)
    }
  } catch (error) {
    console.error('Send failed:', error)
    return fail('Something went wrong. Please try again later.', 500)
  }

  return Response.json({ ok: true })
}
