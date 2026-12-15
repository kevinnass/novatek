import { describe, expect, it } from 'vitest'
import { contactSchema } from '../shared/contact-schema'

const validPayload = {
  name: 'Jean Dupont',
  email: 'jean.dupont@exemple.fr',
  company: 'PME Exemple',
  budget: '5 000 – 15 000 €' as const,
  message: 'Nous souhaitons développer une application web métier pour notre équipe.',
  consent: true as const,
  website: '',
}

describe('contactSchema', () => {
  it('accepte une demande valide', () => {
    const result = contactSchema.safeParse(validPayload)
    expect(result.success).toBe(true)
  })

  it('rejette un nom trop court', () => {
    const result = contactSchema.safeParse({ ...validPayload, name: 'J' })
    expect(result.success).toBe(false)
  })

  it('rejette un e-mail invalide', () => {
    const result = contactSchema.safeParse({ ...validPayload, email: 'invalide' })
    expect(result.success).toBe(false)
  })

  it('rejette un budget hors liste', () => {
    const result = contactSchema.safeParse({ ...validPayload, budget: 'Gratuit' })
    expect(result.success).toBe(false)
  })

  it('rejette un message trop court', () => {
    const result = contactSchema.safeParse({ ...validPayload, message: 'Bonjour' })
    expect(result.success).toBe(false)
  })

  it('rejette si le consentement RGPD est false', () => {
    const result = contactSchema.safeParse({ ...validPayload, consent: false })
    expect(result.success).toBe(false)
  })

  it('rejette si le honeypot website est rempli', () => {
    const result = contactSchema.safeParse({ ...validPayload, website: 'https://spam.example' })
    expect(result.success).toBe(false)
  })
})
