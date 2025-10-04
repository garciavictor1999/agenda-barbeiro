const request = require('supertest')
const app = require('../../index')

describe('Stylist', () => {
  it('should return a stylist', async () => {
    const response = await request(app).get('/stylist')
    expect(response.status).toBe(200)
    
  })
})
