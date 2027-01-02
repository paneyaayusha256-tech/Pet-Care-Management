import request from 'supertest';
import app from '../src/app.js';

describe('GET /api/health', () => {
  it('returns 200 ok with server health status', async () => {
    const res = await request(app).get('/api/health');

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({
      status: 'ok',
      message: 'Server is healthy',
    });
  });

  it('returns 404 for unknown routes', async () => {
    const res = await request(app).get('/api/does-not-exist');

    expect(res.statusCode).toBe(404);
    expect(res.body.status).toBe('fail');
  });
});
