const request = require('supertest');
const app = require('../src/server');
describe('Task API', () => {
  let token;
  beforeAll(async () => {
    const res = await request(app).post('/api/auth/register').send({ name: 'Test', email: 'test@test.com', password: 'password123' });
    token = res.body.token;
  });
  it('should create a task', async () => {
    const res = await request(app).post('/api/tasks').set('Authorization', `Bearer ${token}`).send({ title: 'Test task', priority: 'high' });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe('Test task');
  });
  it('should list tasks', async () => {
    const res = await request(app).get('/api/tasks').set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
  it('should reject unauthenticated', async () => {
    const res = await request(app).get('/api/tasks');
    expect(res.status).toBe(401);
  });
});
