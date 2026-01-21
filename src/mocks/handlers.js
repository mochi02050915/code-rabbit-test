import { http, HttpResponse } from 'msw'

export const handlers = [
  // GET /test0001
  http.get('http://localhost/test0001', () => {
    return HttpResponse.json({
      success: true,
      data: [
        { id: '90001', name: 'Taro Tanaka', email: 'taro@example.com', department: 'Engineering' },
        { id: '90002', name: 'Yuko Sasaki', email: 'yuko@example.com', department: 'Marketing' },
        { id: '90003', name: 'Hanako Suzuki', email: 'hanako@example.com', department: 'Sales' },
        { id: '90004', name: 'Jiro Yamada', email: 'jiro@example.com', department: 'HR' },
        { id: '90005', name: 'Sakura Ito', email: 'sakura@example.com', department: 'Engineering' },
      ],
    })
  }),

  // GET /test0002
  http.get('http://localhost/test0002', ({ request }) => {
    const url = new URL(request.url)
    const sql = url.searchParams.get('sql')

    return HttpResponse.json({
      success: true,
      data: {
        sql: sql || null,
        received_at: new Date().toISOString(),
      },
    })
  }),

  // POST /test0001
  http.post('http://localhost/test0001', async ({ request }) => {
    const body = await request.json()
    return HttpResponse.json({
      success: true,
      data: {
        received: body,
        timestamp: new Date().toISOString(),
      },
    })
  }),

  // POST /test0002
  http.post('http://localhost/test0002', async ({ request }) => {
    const body = await request.json()
    return HttpResponse.json({
      success: true,
      data: {
        received: body,
        timestamp: new Date().toISOString(),
      },
    })
  }),
]
