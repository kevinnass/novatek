import { contactSchema } from '~~/shared/contact-schema'

const RATE_LIMIT_MAX = 5
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000

// Note: limitation en mémoire par instance (réinitialisée lors d'un cold start serverless).
const ipHits = new Map<string, number[]>()

function isRateLimited(ip: string, now: number): boolean {
  const recent = (ipHits.get(ip) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS)
  if (recent.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, recent)
    return true
  }
  recent.push(now)
  ipHits.set(ip, recent)
  return false
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

export default defineEventHandler(async (event) => {
  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  if (isRateLimited(ip, Date.now())) {
    throw createError({
      statusCode: 429,
      statusMessage: 'Trop de demandes envoyées. Merci de réessayer dans quelques minutes.',
    })
  }

  const body = await readBody(event)
  const parsed = contactSchema.safeParse(body)

  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: parsed.error.issues[0]?.message || 'Données du formulaire invalides.',
    })
  }

  const data = parsed.data

  // Honeypot rempli : rejet silencieux ou erreur 400
  if (data.website.length > 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Requête invalide.',
    })
  }

  const config = useRuntimeConfig(event)
  const brevoApiKey = config.brevoApiKey
  const toEmail = config.contactToEmail
  const fromEmail = config.contactFromEmail

  if (!brevoApiKey || !toEmail || !fromEmail) {
    if (import.meta.dev || process.env.NODE_ENV !== 'production') {
      console.info('[contact:dev-simulated]', {
        name: data.name,
        email: data.email,
        company: data.company,
        budget: data.budget,
        messageLength: data.message.length,
      })
      return {
        ok: true,
        simulated: true,
        message: 'Merci, votre demande a bien été envoyée. Je vous réponds sous 1 jour ouvré.',
      }
    }

    throw createError({
      statusCode: 503,
      statusMessage: 'Service d’envoi temporairement indisponible.',
    })
  }

  const safeName = escapeHtml(data.name)
  const safeEmail = escapeHtml(data.email)
  const safeCompany = escapeHtml(data.company || 'Non renseignée')
  const safeBudget = escapeHtml(data.budget)
  const safeMessage = escapeHtml(data.message).replaceAll('\n', '<br>')

  const htmlContent = `
    <h2>Nouvelle demande via le site NOVATEK</h2>
    <p><strong>Nom :</strong> ${safeName}</p>
    <p><strong>E-mail :</strong> ${safeEmail}</p>
    <p><strong>Entreprise :</strong> ${safeCompany}</p>
    <p><strong>Budget :</strong> ${safeBudget}</p>
    <p><strong>Message :</strong></p>
    <p>${safeMessage}</p>
  `

  const textContent = [
    'Nouvelle demande via le site NOVATEK',
    `Nom : ${data.name}`,
    `E-mail : ${data.email}`,
    `Entreprise : ${data.company || 'Non renseignée'}`,
    `Budget : ${data.budget}`,
    '',
    'Message :',
    data.message,
  ].join('\n')

  try {
    await $fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': brevoApiKey,
        'content-type': 'application/json',
        accept: 'application/json',
      },
      body: {
        sender: {
          name: 'NOVATEK Site Web',
          email: fromEmail,
        },
        to: [{ email: toEmail, name: 'Kevin Nassara' }],
        replyTo: { email: data.email, name: data.name },
        subject: `[NOVATEK] Demande de ${data.name} (${data.budget})`,
        htmlContent,
        textContent,
      },
    })
  } catch {
    throw createError({
      statusCode: 502,
      statusMessage: 'L’envoi de l’e-mail a échoué.',
    })
  }

  return {
    ok: true,
    simulated: false,
    message: 'Merci, votre demande a bien été envoyée. Je vous réponds sous 1 jour ouvré.',
  }
})
