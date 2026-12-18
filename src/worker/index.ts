import { Hono } from 'hono'

import { validateEnrol, validateSubscribe } from '../shared/validation'

// The Worker in front of the static site. Nothing is stored server-side:
// connect /api/subscribe to your email provider and /api/enrol to your
// payment provider (or a D1 table). Everything else falls through to the
// built assets (single-page-application mode).
type Env = { ASSETS: Fetcher }

const app = new Hono<{ Bindings: Env }>()

const readJson = async (req: Request): Promise<Record<string, unknown> | null> => {
  try {
    const body = await req.json()
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

const ref = (prefix: string) => `${prefix}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`

app.get('/api/health', (c) => c.json({ ok: true }))

app.post('/api/subscribe', async (c) => {
  const body = await readJson(c.req.raw)
  if (!body) return c.json({ error: 'Send a JSON body.' }, 400)
  const errors = validateSubscribe(body)
  if (Object.keys(errors).length) return c.json({ error: 'Check the highlighted fields.', errors }, 422)
  return c.json({ ok: true, email: String(body.email).trim().toLowerCase() }, 201)
})

app.post('/api/enrol', async (c) => {
  const body = await readJson(c.req.raw)
  if (!body) return c.json({ error: 'Send a JSON body.' }, 400)
  const errors = validateEnrol(body)
  if (Object.keys(errors).length) return c.json({ error: 'Check the highlighted fields.', errors }, 422)
  return c.json({ ok: true, ref: ref('WM'), plan: body.plan }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'Not found' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
