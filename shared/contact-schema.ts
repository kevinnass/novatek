import { z } from 'zod'

export const BUDGET_OPTIONS = [
  'Moins de 1 000 €',
  '1 000 – 5 000 €',
  '5 000 – 15 000 €',
  '15 000 – 30 000 €',
  'Plus de 30 000 €',
  'Je ne sais pas encore',
] as const

export const contactSchema = z.object({
  name: z
    .string({ required_error: 'Veuillez indiquer votre nom.' })
    .trim()
    .min(2, 'Le nom doit contenir au moins 2 caractères.')
    .max(80, 'Le nom ne doit pas dépasser 80 caractères.'),
  email: z
    .string({ required_error: 'Veuillez indiquer votre adresse e-mail.' })
    .trim()
    .email('Veuillez saisir une adresse e-mail valide.'),
  company: z
    .string()
    .trim()
    .max(120, 'Le nom de l’entreprise ne doit pas dépasser 120 caractères.')
    .optional()
    .default(''),
  budget: z.enum(BUDGET_OPTIONS, {
    errorMap: () => ({ message: 'Veuillez sélectionner une fourchette budgétaire.' }),
  }),
  message: z
    .string({ required_error: 'Veuillez décrire votre besoin.' })
    .trim()
    .min(10, 'Le message doit contenir au moins 10 caractères.')
    .max(3000, 'Le message ne doit pas dépasser 3 000 caractères.'),
  consent: z.literal(true, {
    errorMap: () => ({
      message: 'Vous devez accepter le traitement de vos données pour envoyer la demande.',
    }),
  }),
  website: z.string().max(0, 'Champ invalide.').optional().default(''),
})

export type ContactFormInput = z.infer<typeof contactSchema>
