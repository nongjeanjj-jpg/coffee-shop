import { describe, expect, it } from 'vitest'
import { app } from '../app.ts'

function patchCoffee(id: number, body: unknown) {
  return app.request(`/api/coffees/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

describe('/api/coffees', () => {
  it('GET returns the coffee', async () => {
    const res = await app.request('/api/coffees/1')

    expect(res.status).toBe(200)
    expect(await res.json()).toMatchObject({ id: 1, name: 'Espresso' })
  })

  it('PATCH updates availability and returns the coffee', async () => {
    try {
      const res = await patchCoffee(1, { available: false })
      expect(res.status).toBe(200)
      expect(await res.json()).toMatchObject({ id: 1, available: false })
    } finally {
      await patchCoffee(1, { available: true })
    }
  })

  it('returns 400 for a non-boolean availability', async () => {
    const res = await patchCoffee(1, { available: 'false' })
    expect(res.status).toBe(400)
  })

  it('returns 404 for an unknown coffee', async () => {
    const res = await patchCoffee(999, { available: false })
    expect(res.status).toBe(404)
  })
})
