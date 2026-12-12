// Pruebas de los defectos encontrados en la revisión estática previa al despliegue (DEF-03, OBS-02).
import {describe, it, expect, afterEach} from 'vitest';
import request from 'supertest';
import {newApp, producer} from './helpers.js';

const HOST = 'agrotrack.example';
const register = (app) => request(app).post('/api/auth/register')
  .set('Host', HOST).set('Origin', `https://${HOST}`).set('X-Forwarded-Proto', 'https')
  .send({name: 'Productor Proxy', email: `proxy${Date.now()}@example.com`, password: 'segura123'});

describe('DEF-03: despliegue detrás de un proxy HTTPS', () => {
  afterEach(() => { delete process.env.TRUST_PROXY; });

  it('IT-DEP-01 sin TRUST_PROXY, un POST desde https detrás del proxy se rechaza (comportamiento previo documentado)', async () => {
    const {app} = newApp();
    const r = await register(app);
    expect(r.status).toBe(403);
  });

  it('IT-DEP-02 con TRUST_PROXY=1, el registro desde https detrás del proxy funciona', async () => {
    process.env.TRUST_PROXY = '1';
    const {app} = newApp();
    const r = await register(app);
    expect(r.status).toBe(200);
    expect(r.headers['set-cookie'][0]).toMatch(/agro_session=/);
  });

  it('IT-DEP-03 con TRUST_PROXY=1, un origen https distinto sigue rechazado', async () => {
    process.env.TRUST_PROXY = '1';
    const {app} = newApp();
    const r = await request(app).post('/api/auth/register')
      .set('Host', HOST).set('Origin', 'https://otro-sitio.example').set('X-Forwarded-Proto', 'https')
      .send({name: 'Atacante', email: 'x@example.com', password: 'segura123'});
    expect(r.status).toBe(403);
  });
});

describe('OBS-02: rutas inexistentes de la API', () => {
  it('IT-DEP-04 con sesión, una ruta /api inexistente responde 404 en JSON', async () => {
    const {app} = newApp();
    const agent = await producer(app);
    const r = await agent.get('/api/no-existe');
    expect(r.status).toBe(404);
    expect(r.headers['content-type']).toMatch(/json/);
    expect(r.body.error).toBe('Recurso no encontrado.');
  });

  it('IT-DEP-05 sin sesión, una ruta /api inexistente sigue respondiendo 401', async () => {
    const {app} = newApp();
    const r = await request(app).get('/api/no-existe');
    expect(r.status).toBe(401);
  });
});
