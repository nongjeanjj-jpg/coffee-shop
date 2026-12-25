import { Hono } from 'hono'
import { initialMenu } from '../coffee.ts'

export const coffeesRoute = new Hono()
  .get('/:id', (c) => {
    const id = Number(c.req.param('id'))
    const coffee = initialMenu.find((item) => item.id === id)
    if (!coffee) return c.json({ error: 'ไม่พบเมนู' }, 404)
    return c.json(coffee)
  })
  .patch('/:id', async (c) => {
    const id = Number(c.req.param('id'))
    const coffee = initialMenu.find((item) => item.id === id)
    if (!coffee) return c.json({ error: 'ไม่พบเมนู' }, 404)

    const body: unknown = await c.req.json()
    if (
      typeof body !== 'object' ||
      body === null ||
      !('available' in body) ||
      typeof body.available !== 'boolean'
    ) {
      return c.json({ error: 'กรุณาส่ง available เป็น boolean' }, 400)
    }

    coffee.available = body.available
    return c.json(coffee)
  })
