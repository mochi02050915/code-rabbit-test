import { describe, it, expect } from 'vitest'

const BASE_URL = 'http://localhost'

describe('Mock API', () => {
  it('should fetch data from /test0001', async () => {
    const response = await fetch(`${BASE_URL}/test0001`)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.success).toBe(true)
    expect(Array.isArray(data.data)).toBe(true)
    expect(data.data[0].message).toBe('Mock data from test0001')
  })

  it('should fetch data from /test0002', async () => {
    const response = await fetch(`${BASE_URL}/test0002`)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.success).toBe(true)
    expect(data.data.message).toBe('Mock data from test0002')
  })

  it('should post data to /test0001', async () => {
    const payload = { name: 'test', value: 123 }
    const response = await fetch(`${BASE_URL}/test0001`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.success).toBe(true)
    expect(data.data.received).toEqual(payload)
  })
})
