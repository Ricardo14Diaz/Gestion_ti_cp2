const request = require('supertest');
const createApp = require('../src/app');

describe('Variante básica', () => {
  const app = createApp('basic');
  test('GET / devuelve la variante basic', async () => {
    const res = await request(app).get('/');
    expect(res.body.variant).toBe('basic');
  });
  test('GET /productos responde 200', async () => {
    const res = await request(app).get('/productos');
    expect(res.status).toBe(200);
  });
  test('POST /ventas crea una venta', async () => {
    const res = await request(app).post('/ventas').send({ total: 50 });
    expect(res.status).toBe(201);
  });
  test('/reportes NO existe en básica', async () => {
    const res = await request(app).get('/reportes');
    expect(res.status).toBe(404);
  });
});

describe('Variante premium', () => {
  const app = createApp('premium');
  test('/reportes existe en premium', async () => {
    const res = await request(app).get('/reportes');
    expect(res.status).toBe(200);
  });
  test('/descuentos calcula el precio final', async () => {
    const res = await request(app).post('/descuentos').send({ precio: 100, porcentaje: 10 });
    expect(res.body.precioFinal).toBe(90);
  });
});