// Recorrido que genera las capturas de evidencia del MVP (docs/evidencias/capturas/).
// No es una prueba de regresión: las aserciones solo confirman que cada pantalla cargó antes de capturarla.
// Ejecutar con: npm run evidencias
import {test, expect} from '@playwright/test';

const DIR = 'docs/evidencias/capturas';
// Espera a que terminen las animaciones de entrada y los avisos temporales antes de capturar.
const shot = async (page, name) => { await page.waitForTimeout(1500); return page.screenshot({path: `${DIR}/${name}.png`, fullPage: true}); };

test('capturas del flujo del productor (T1–T5 del guion de aceptación)', async ({page}) => {
  await page.goto('/');
  await shot(page, '01-inicio-sesion');

  // T1: crear cuenta y completar la finca (HU-01, HU-02, HU-11)
  await page.getByRole('button', {name: 'Crea tu cuenta'}).click();
  await page.getByLabel('Nombre completo', {exact: true}).fill('Productora Evidencia');
  await page.getByLabel('Correo electrónico', {exact: true}).fill(`evidencia.${Date.now()}@example.com`);
  await page.getByLabel('Contraseña', {exact: true}).fill('PruebaSegura123');
  await shot(page, '02-T1-crear-cuenta');
  await page.getByRole('button', {name: 'Crear mi cuenta'}).click();
  await expect(page.getByRole('heading', {name: 'Hola, Productora'})).toBeVisible();
  await page.getByRole('button', {name: 'Completar perfil'}).click();
  await page.getByLabel('Nombre de la finca').fill('Finca Evidencia');
  await page.getByLabel('Ubicación').fill('Alajuela, Costa Rica');
  await page.getByLabel('Área total').fill('5');
  await page.getByRole('button', {name: 'Guardar información'}).click();
  await expect(page.getByRole('status')).toContainText('guardados');
  await shot(page, '03-T1-perfil-finca-guardado');

  // T2: registrar un lote (HU-03, HU-04)
  await page.getByRole('button', {name: 'Mis lotes', exact: false}).first().click();
  await page.locator('.page-heading').getByRole('button', {name: 'Nuevo lote', exact: true}).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Nombre del lote').fill('Lote Norte');
  await dialog.getByLabel('Cultivo').fill('Café');
  await dialog.getByLabel('Área (hectáreas)').fill('2');
  await shot(page, '04-T2-formulario-lote');
  await dialog.getByRole('button', {name: 'Guardar lote'}).click();
  await expect(page.getByText('Lote Norte', {exact: true})).toBeVisible();
  await shot(page, '05-T2-lote-creado');

  // T3: registrar una cosecha (HU-05)
  await page.getByRole('button', {name: 'Actividades', exact: true}).click();
  await page.getByRole('button', {name: 'Registrar actividad', exact: true}).click();
  await page.getByLabel('Cantidad *', {exact: true}).fill('80');
  await page.getByLabel('Descripción *', {exact: true}).fill('Primera recolección');
  await shot(page, '06-T3-formulario-cosecha');
  await page.getByRole('button', {name: 'Guardar actividad'}).click();
  await expect(page.getByText('Cosecha registrada', {exact: true})).toBeVisible();
  await shot(page, '07-T3-historial-HU08');

  // T5: generar el reporte (HU-09, HU-10)
  await page.getByRole('button', {name: 'Reportes', exact: true}).click();
  await page.getByLabel('Lote para el reporte').selectOption({label: 'Lote Norte'});
  await page.getByRole('button', {name: 'Generar reporte', exact: true}).click();
  await expect(page.getByText('Primera recolección · 80 kg')).toBeVisible();
  await shot(page, '08-T5-reporte-trazabilidad');

  // Vista móvil (RNF de usabilidad)
  await page.setViewportSize({width: 390, height: 844});
  await shot(page, '09-vista-movil');
});

test('capturas del módulo de animales (CC-02)', async ({page}) => {
  await page.goto('/');
  await page.getByRole('button', {name: 'Explorar con datos de ejemplo'}).click();
  await expect(page.getByRole('heading', {name: 'Hola, Gabriel'})).toBeVisible();
  await shot(page, '10-demo-panel');
  await page.getByRole('button', {name: 'Animales', exact: true}).click();
  await expect(page.getByRole('heading', {name: 'Luna', exact: true})).toBeVisible();
  await shot(page, '11-animales-listado');
});

test('captura de control de acceso: lote de otro productor responde 404 (HU-12)', async ({page, playwright, baseURL}) => {
  // Productor A crea un lote
  const a = await playwright.request.newContext({baseURL});
  await a.post('/api/auth/register', {data: {name: 'Productor A', email: `a.${Date.now()}@example.com`, password: 'PruebaSegura123'}});
  await a.put('/api/profile', {data: {name: 'Productor A', farm: 'Finca A', location: 'Heredia', area: 3, phone: '8888 8888'}});
  const lot = await (await a.post('/api/lots', {data: {name: 'Lote privado', crop: 'Café', area: 1, date: '2026-09-01', status: 'En producción'}})).json();
  const id = lot.id ?? lot.lot?.id;
  // Productor B intenta abrirlo
  const b = await playwright.request.newContext({baseURL});
  await b.post('/api/auth/register', {data: {name: 'Productor B', email: `b.${Date.now()}@example.com`, password: 'PruebaSegura123'}});
  const r = await b.get(`/api/lots/${id}/report`);
  expect(r.status()).toBe(404);
  await page.setContent(`<pre style="font:16px monospace;padding:24px">Productor A creó el lote ${id}\nProductor B: GET /api/lots/${id}/report\nHTTP ${r.status()}\n${await r.text()}</pre>`);
  await page.screenshot({path: `${DIR}/12-HU12-lote-ajeno-404.png`});
});
