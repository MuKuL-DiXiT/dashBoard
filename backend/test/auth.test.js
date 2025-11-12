const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/index');
const User = require('../src/models/User');

describe('Auth', () => {
  beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI);
  });
  
  afterAll(async () => {
    await User.deleteMany({});
    await mongoose.disconnect();
  });

  test('signup and login', async () => {
    const email = `test${Date.now()}@test.com`;
    const signupRes = await request(app).post('/auth/signup').send({ 
      name: 'Test User', 
      email, 
      password: 'secret123', 
      role: 'User' 
    });
    expect(signupRes.statusCode).toBe(200);
    expect(signupRes.body.token).toBeTruthy();

    const loginRes = await request(app).post('/auth/login').send({ 
      email, 
      password: 'secret123' 
    });
    expect(loginRes.statusCode).toBe(200);
    expect(loginRes.body.token).toBeTruthy();
    
    const meRes = await request(app)
      .get('/auth/me')
      .set('Authorization', `Bearer ${loginRes.body.token}`);
    expect(meRes.statusCode).toBe(200);
    expect(meRes.body.user.email).toBe(email);
  }, 20000);
});
