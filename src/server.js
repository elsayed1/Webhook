import { Hono } from 'hono'

const app = new Hono()

app.post('/webhook', async (c) => {
  const body = await c.req.json()

  // small data mutation
  const transformed = {
    ...body,
    processedAt: new Date().toISOString(),
  }

  // forward to another webhook
  await fetch('https://example.com/another-webhook', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(transformed),
  })

  return c.json({ status: 'ok' })
})

app.get('/', (c) => {
    return c.text('Webhook server is running.')
})

export default app
