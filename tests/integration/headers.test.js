// Pruebas de los defectos encontrados por OWASP ZAP (baseline local del 13/12/2026): DEF-04, DEF-05 y DEF-06.
import {describe, it, expect, afterEach} from 'vitest';
import {mkdtempSync, writeFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {request} from './helpers.js';
import {createApp, serveClient} from '../../server/app.js';

const directives = (header) => Object.fromEntries((header || '').split(';').map(d => d.trim()).filter(Boolean).map(d => {const [name, ...values] = d.split(/\s+/); return [name, values.join(' ')];}));

describe('Cabeceras de seguridad (ZAP baseline)', () => {
  afterEach(() => { delete process.env.SECURE_COOKIES; });

  it('IT-SEG-10 DEF-04: envía una Content-Security-Policy restrictiva compatible con la interfaz', async () => {
    const {app} = createApp();
    const res = await request(app).get('/api/me');
    const csp = directives(res.headers['content-security-policy']);
    expect(csp['default-src']).toBe("'self'");
    expect(csp['script-src']).toBe("'self'");
    expect(csp['object-src']).toBe("'none'");
    expect(csp['base-uri']).toBe("'self'");
    expect(csp['form-action']).toBe("'self'");
    expect(csp['frame-ancestors']).toBe("'none'");
  });

  it('IT-SEG-11 DEF-05: impide que la aplicación se cargue dentro de un marco (anti-clickjacking)', async () => {
    const {app} = createApp();
    const res = await request(app).get('/api/me');
    expect(res.headers['x-frame-options']).toBe('DENY');
    expect(directives(res.headers['content-security-policy'])['frame-ancestors']).toBe("'none'");
  });

  it('IT-SEG-12 DEF-06: una ruta inexistente de la interfaz responde 404 sin perder la CSP completa', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'agrotrack-dist-'));
    try {
      writeFileSync(join(dir, 'index.html'), '<!doctype html><title>AgroTrack CR</title>');
      const {app} = createApp();
      serveClient(app, dir);
      expect((await request(app).get('/')).status).toBe(200);
      for (const path of ['/robots.txt', '/sitemap.xml']) {
        const res = await request(app).get(path);
        expect(res.status, path).toBe(404);
        const csp = directives(res.headers['content-security-policy']);
        expect(csp['default-src'], path).toBe("'self'");
        expect(csp['frame-ancestors'], path).toBe("'none'");
        expect(csp['form-action'], path).toBe("'self'");
      }
    } finally { rmSync(dir, {recursive: true, force: true}); }
  });

  it('IT-SEG-13 envía Permissions-Policy y HSTS solo cuando SECURE_COOKIES=true', async () => {
    const local = await request(createApp().app).get('/api/me');
    expect(local.headers['permissions-policy']).toMatch(/camera=\(\)/);
    expect(local.headers).not.toHaveProperty('strict-transport-security');
    process.env.SECURE_COOKIES = 'true';
    const secure = await request(createApp().app).get('/api/me');
    expect(secure.headers['strict-transport-security']).toBe('max-age=31536000');
  });

  it('IT-SEG-14 sin CSP en modo desarrollo, porque Vite inyecta scripts en línea', async () => {
    const {app} = createApp(':memory:', {csp: false});
    const res = await request(app).get('/api/me');
    expect(res.headers).not.toHaveProperty('content-security-policy');
    expect(res.headers['x-frame-options']).toBe('DENY');
  });
});
