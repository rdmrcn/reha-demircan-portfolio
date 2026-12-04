type ContactPayload = {
  topic?: unknown
  name?: unknown
  email?: unknown
  message?: unknown
  website?: unknown
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function jsonResponse(body: Record<string, unknown>, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

export async function POST(request: Request): Promise<Response> {
  let payload: ContactPayload
  try {
    payload = (await request.json()) as ContactPayload
  } catch {
    return jsonResponse({ error: 'Invalid JSON payload' }, 400)
  }

  // Silently accept honeypot triggers from automated bots.
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return jsonResponse({ ok: true }, 200)
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : ''
  const email = typeof payload.email === 'string' ? payload.email.trim() : ''
  const message = typeof payload.message === 'string' ? payload.message.trim() : ''
  const topic =
    typeof payload.topic === 'string' && payload.topic.trim().length > 0
      ? payload.topic.trim().slice(0, 80)
      : 'Portfolio Inquiry'

  if (!name || name.length > 120 || !EMAIL_RE.test(email) || !message || message.length > 4000) {
    return jsonResponse({ error: 'Invalid contact form fields' }, 400)
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return jsonResponse({ configured: false }, 503)
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || 'rdemircan2006@gmail.com'
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>'

  const resendResponse = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: email,
      subject: `[${topic}] ${name} → Reha Demircan`,
      text: `${message}\n\n---\nFrom: ${name} <${email}>\nTopic: ${topic}`,
    }),
  })

  if (!resendResponse.ok) {
    return jsonResponse({ error: 'Email delivery failed' }, 502)
  }

  return jsonResponse({ ok: true }, 200)
}
