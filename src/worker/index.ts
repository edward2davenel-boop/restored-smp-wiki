import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'

// The Worker serves the built SPA and the small public API. No user data is
// stored anywhere: there is no database, no account and no admin area.
type Env = {
  ASSETS: Fetcher
  MINECRAFT_HOST?: string
}

type ServerStatus = {
  online: boolean | null
  players: number | null
  max: number | null
}

const DEFAULT_HOST = 'restored.serveminecraft.net'
const STATUS_TTL_MS = 60_000
const UPSTREAM_TIMEOUT_MS = 5_000

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join('; ')

const SECURITY_HEADERS: Record<string, string> = {
  'Content-Security-Policy': CONTENT_SECURITY_POLICY,
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
}

function isLocalHost(hostname: string): boolean {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname.endsWith('.localhost')
}

// Small in-memory cache per Worker isolate, plus an HTTP cache header so the
// browser also waits 60 seconds between status checks.
const statusCache = new Map<string, { value: ServerStatus; expires: number }>()

function parseStatus(data: unknown): ServerStatus | null {
  if (!data || typeof data !== 'object') return null
  const raw = data as { online?: unknown; players?: { online?: unknown; max?: unknown } }
  const online = raw.online === true
  const players = raw.players?.online
  const max = raw.players?.max
  const validPlayers = typeof players === 'number' && Number.isInteger(players) && players >= 0 && players < 1_000_000
  const validMax = typeof max === 'number' && Number.isInteger(max) && max >= 0 && max < 1_000_000
  return {
    online,
    players: online && validPlayers ? players : null,
    max: online && validMax ? max : null,
  }
}

async function fetchServerStatus(host: string): Promise<{ status: ServerStatus; cacheable: boolean }> {
  const cached = statusCache.get(host)
  if (cached && cached.expires > Date.now()) return { status: cached.value, cacheable: true }

  try {
    const response = await fetch(`https://api.mcsrvstat.us/3/${encodeURIComponent(host)}`, {
      headers: { Accept: 'application/json', 'User-Agent': 'restored-smp-wiki' },
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    })
    if (!response.ok) throw new Error(`Upstream status ${response.status}`)
    const parsed = parseStatus(await response.json())
    if (!parsed) throw new Error('Invalid upstream payload')
    statusCache.set(host, { value: parsed, expires: Date.now() + STATUS_TTL_MS })
    return { status: parsed, cacheable: true }
  } catch {
    // Do not cache failures, so the next request retries quickly.
    return { status: { online: null, players: null, max: null }, cacheable: false }
  }
}

const app = new Hono<{ Bindings: Env }>()

// HTTPS only. Local development stays on http.
app.use('*', async (c, next) => {
  const url = new URL(c.req.url)
  if (url.protocol === 'http:' && !isLocalHost(url.hostname)) {
    url.protocol = 'https:'
    return c.redirect(url.toString(), 308)
  }
  await next()
  // Responses from the assets binding (and some fetch responses) have
  // immutable headers, so copy them into a new mutable Headers object.
  const response = c.res
  const headers = new Headers(response.headers)
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(name, value)
  }
  c.res = new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  })
})

// JSON only and tiny bodies on the API; no form posts exist anywhere.
app.use('/api/*', bodyLimit({ maxSize: 4 * 1024, onError: (c) => c.json({ error: 'Request is too large.' }, 413) }))

app.get('/api/health', (c) => c.json({ ok: true }))

app.get('/api/status', async (c) => {
  const host = c.env.MINECRAFT_HOST?.trim() || DEFAULT_HOST
  if (!/^[a-zA-Z0-9.-]{1,253}$/.test(host)) {
    return c.json({ error: 'Server address is not configured correctly.' }, 500)
  }
  const { status, cacheable } = await fetchServerStatus(host)
  c.header('Cache-Control', cacheable ? 'public, max-age=60, s-maxage=60' : 'no-store')
  return c.json(status)
})

app.all('/api/*', (c) => c.json({ error: 'Not found.' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
