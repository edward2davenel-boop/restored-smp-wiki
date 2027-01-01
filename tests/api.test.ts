import { afterEach, expect, test } from 'bun:test'
import app from '../src/worker/index'

const realFetch = globalThis.fetch

function env(overrides: Record<string, unknown> = {}) {
  const assets = {
    fetch: async () => new Response('<!doctype html><title>site</title>', { headers: { 'Content-Type': 'text/html' } }),
  }
  return { ASSETS: assets, ...overrides } as never
}

afterEach(() => {
  globalThis.fetch = realFetch
})

test('plain HTTP is redirected to HTTPS, local development is not', async () => {
  const insecure = await app.request('http://example.test/regles', {}, env())
  expect(insecure.status).toBe(308)
  expect(insecure.headers.get('location')).toBe('https://example.test/regles')

  const local = await app.request('http://localhost:5173/', {}, env())
  expect(local.status).toBe(200)
})

test('every response carries the security headers', async () => {
  for (const path of ['/api/health', '/', '/regles']) {
    const response = await app.request(`https://example.test${path}`, {}, env())
    expect(response.status).toBe(200)
    const csp = response.headers.get('content-security-policy') ?? ''
    expect(csp).toContain("default-src 'self'")
    expect(csp).toContain("frame-ancestors 'none'")
    expect(csp).toContain("object-src 'none'")
    expect(csp).not.toContain('fonts.googleapis.com')
    expect(response.headers.get('strict-transport-security')).toContain('max-age=31536000')
    expect(response.headers.get('x-content-type-options')).toBe('nosniff')
    expect(response.headers.get('x-frame-options')).toBe('DENY')
    expect(response.headers.get('referrer-policy')).toBe('strict-origin-when-cross-origin')
    expect(response.headers.get('permissions-policy')).toContain('geolocation=()')
  }
})

test('static asset responses with immutable headers do not crash the Worker', async () => {
  const immutable = new Headers({ 'Content-Type': 'text/html' })
  immutable.set = () => {
    throw new TypeError('immutable headers')
  }
  const asset = new Response('<!doctype html><title>site</title>')
  Object.defineProperty(asset, 'headers', { value: immutable })
  const workersEnv = { ASSETS: { fetch: async () => asset } } as never

  const response = await app.request('https://example.test/', {}, workersEnv)
  expect(response.status).toBe(200)
  expect(response.headers.get('content-security-policy')).toContain("frame-ancestors 'none'")
  expect(response.headers.get('x-content-type-options')).toBe('nosniff')
  expect(await response.text()).toContain('site')
})

test('status route validates and maps the upstream player count', async () => {
  let calls = 0
  globalThis.fetch = (async () => {
    calls += 1
    return new Response(JSON.stringify({ online: true, players: { online: 7, max: 40 } }), {
      headers: { 'Content-Type': 'application/json' },
    })
  }) as unknown as typeof fetch

  const first = await app.request('https://example.test/api/status', {}, env({ MINECRAFT_HOST: 'play.example.test' }))
  expect(first.status).toBe(200)
  expect(await first.json()).toEqual({ online: true, players: 7, max: 40 })
  expect(first.headers.get('cache-control')).toContain('max-age=60')

  // Second call is served from the in-memory cache, not upstream.
  const second = await app.request('https://example.test/api/status', {}, env({ MINECRAFT_HOST: 'play.example.test' }))
  expect(await second.json()).toEqual({ online: true, players: 7, max: 40 })
  expect(calls).toBe(1)
})

test('status route hides malformed upstream values and failures', async () => {
  globalThis.fetch = (async () =>
    new Response(JSON.stringify({ online: true, players: { online: '9999999999', max: -3 } }), {
      headers: { 'Content-Type': 'application/json' },
    })) as unknown as typeof fetch
  const weird = await app.request('https://example.test/api/status', {}, env({ MINECRAFT_HOST: 'weird.example.test' }))
  expect(await weird.json()).toEqual({ online: true, players: null, max: null })

  globalThis.fetch = (async () => {
    throw new Error('network down')
  }) as unknown as typeof fetch
  const down = await app.request('https://example.test/api/status', {}, env({ MINECRAFT_HOST: 'down.example.test' }))
  expect(down.status).toBe(200)
  expect(await down.json()).toEqual({ online: null, players: null, max: null })
  expect(down.headers.get('cache-control')).toBe('no-store')
})

test('unknown API routes stay JSON and oversized bodies are rejected', async () => {
  const missing = await app.request('https://example.test/api/missing', {}, env())
  expect(missing.status).toBe(404)
  expect((await missing.json()).error).toBeString()

  const wrongMethod = await app.request('https://example.test/api/status', { method: 'POST', body: 'x' }, env())
  expect(wrongMethod.status).toBe(404)
  expect(wrongMethod.headers.get('content-type')).toContain('application/json')

  const oversized = await app.request(
    'https://example.test/api/health',
    { method: 'POST', body: 'x'.repeat(8_000) },
    env(),
  )
  expect(oversized.status).toBe(413)
})
