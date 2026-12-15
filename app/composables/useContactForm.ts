import { BUDGET_OPTIONS, contactSchema, type ContactFormInput } from '~~/shared/contact-schema'

type FieldName = keyof ContactFormInput

export function useContactForm() {
  const form = reactive({
    name: '',
    email: '',
    company: '',
    budget: '' as '' | (typeof BUDGET_OPTIONS)[number],
    message: '',
    consent: false,
    website: '',
  })

  const fieldErrors = ref<Partial<Record<FieldName, string>>>({})
  const status = ref<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const serverMessage = ref('')

  function resetForm() {
    form.name = ''
    form.email = ''
    form.company = ''
    form.budget = ''
    form.message = ''
    form.consent = false
    form.website = ''
    fieldErrors.value = {}
  }

  function validateClient(): boolean {
    const parsed = contactSchema.safeParse(form)
    if (parsed.success) {
      fieldErrors.value = {}
      return true
    }

    const errors: Partial<Record<FieldName, string>> = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as FieldName | undefined
      if (key && !errors[key]) {
        errors[key] = issue.message
      }
    }
    fieldErrors.value = errors
    return false
  }

  async function submit() {
    serverMessage.value = ''
    if (!validateClient()) {
      status.value = 'error'
      serverMessage.value = 'Veuillez corriger les champs signalés ci-dessous.'
      return
    }

    status.value = 'submitting'

    try {
      const response = await $fetch<{ message: string }>('/api/contact', {
        method: 'POST',
        body: form,
      })
      status.value = 'success'
      serverMessage.value = response.message
      resetForm()
    } catch {
      status.value = 'error'
      serverMessage.value = 'error'
    }
  }

  return {
    form,
    fieldErrors,
    status,
    serverMessage,
    budgetOptions: BUDGET_OPTIONS,
    submit,
  }
}
