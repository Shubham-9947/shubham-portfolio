// Shared by the forms and the Worker so both reject the same input.
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const TOPICS = ['tricks', 'teardowns', 'course'] as const
export const PLAN_IDS = ['solo', 'studio'] as const

export type FieldErrors = Record<string, string>

export function validateSubscribe(input: { email?: unknown; name?: unknown; topics?: unknown }): FieldErrors {
  const errors: FieldErrors = {}
  const email = typeof input.email === 'string' ? input.email.trim() : ''
  if (!EMAIL_RE.test(email)) errors.email = 'Enter an email address like name@example.com.'
  if (input.name !== undefined && (typeof input.name !== 'string' || input.name.length > 80)) errors.name = 'Keep your name under 80 characters.'
  if (input.topics !== undefined) {
    const ok = Array.isArray(input.topics) && input.topics.length > 0 && input.topics.every((t) => (TOPICS as readonly string[]).includes(t as string))
    if (!ok) errors.topics = 'Pick at least one thing to receive.'
  }
  return errors
}

export function validateEnrol(input: { name?: unknown; email?: unknown; plan?: unknown }): FieldErrors {
  const errors: FieldErrors = {}
  const name = typeof input.name === 'string' ? input.name.trim() : ''
  const email = typeof input.email === 'string' ? input.email.trim() : ''
  if (name.length < 2 || name.length > 80) errors.name = 'Tell me your name (2 to 80 characters).'
  if (!EMAIL_RE.test(email)) errors.email = 'Enter an email address like name@example.com.'
  if (!(PLAN_IDS as readonly string[]).includes(input.plan as string)) errors.plan = 'Pick a seat.'
  return errors
}
