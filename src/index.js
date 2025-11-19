import app from './server.js'
import { serve } from '@hono/node-server'

serve({
  fetch: app.fetch,
  port: Number(process.env.PORT) || 3000
})