import request from 'supertest';
import app from '../src/app.js';
import {
  cleanupTestUserByEmail,
  closeTestDb,
  setupTestDb,
} from './helpers/db.js';
import { createTempPngBuffer, removeUploadedFile } from './helpers/files.js';

const TEST_EMAIL = `jest_owner_${Date.now()}@gmail.com`;
let uploadedAvatar = '';

beforeAll(async () => {
  await setupTestDb();
});

afterAll(async () => {
  await cleanupTestUserByEmail(TEST_EMAIL);
  removeUploadedFile(uploadedAvatar);
  await closeTestDb();
});

describe('Auth API (/api/auth)', () => {
  it('rejects invalid email formats on registration', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .field('name', 'Test Owner')
      .field('email', 'not-an-email')
      .field('password', 'password123')
      .attach('profile_picture', createTempPngBuffer(), 'avatar.png');

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(/valid email/i);
  });

  it('requires a profile picture when registering a pet_owner', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Test Owner',
      email: TEST_EMAIL,
      password: 'password123',
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(/profile picture/i);
  });

  it('registers a pet_owner with profile_picture and prevents duplicates', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .field('name', 'Jest Pet Owner')
      .field('email', TEST_EMAIL)
      .field('password', 'password123')
      .attach('profile_picture', createTempPngBuffer(), 'avatar.png');

    expect(res.statusCode).toBe(201);
    expect(res.body.data.user.email).toBe(TEST_EMAIL);
    expect(res.body.data.user.role).toBe('pet_owner');
    expect(res.body.data.user.profile_picture).toMatch(/^\/uploads\//);
    uploadedAvatar = res.body.data.user.profile_picture;

    const dup = await request(app)
      .post('/api/auth/register')
      .field('name', 'Jest Pet Owner')
      .field('email', TEST_EMAIL)
      .field('password', 'password123')
      .attach('profile_picture', createTempPngBuffer(), 'avatar.png');

    if (dup.body?.data?.user?.profile_picture) {
      removeUploadedFile(dup.body.data.user.profile_picture);
    }
    expect(dup.statusCode).toBe(409);
  });

  it('logs in, accesses /me with cookie, and rejects unauthenticated /me', async () => {
    const unauthMe = await request(app).get('/api/auth/me');
    expect(unauthMe.statusCode).toBe(401);

    const loginRes = await request(app).post('/api/auth/login').send({
      email: TEST_EMAIL,
      password: 'password123',
    });

    expect(loginRes.statusCode).toBe(200);
    const cookies = loginRes.headers['set-cookie'];
    expect(cookies).toBeDefined();

    const meRes = await request(app)
      .get('/api/auth/me')
      .set('Cookie', cookies);

    expect(meRes.statusCode).toBe(200);
    expect(meRes.body.data.user.email).toBe(TEST_EMAIL);
  });

  it('handles forgot-password request cleanly', async () => {
    const res = await request(app)
      .post('/api/auth/forgot-password')
      .send({ email: TEST_EMAIL });

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('success');
  });

  it('rejects invalid reset-password tokens', async () => {
    const res = await request(app).post('/api/auth/reset-password').send({
      token: 'invalid_token_value_123456',
      password: 'newpassword123',
    });

    expect(res.statusCode).toBe(400);
  });
});
