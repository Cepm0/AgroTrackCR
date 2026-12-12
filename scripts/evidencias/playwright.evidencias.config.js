// Configuración para generar capturas de evidencia sin mezclarlas con la suite de regresión.
import base from '../../playwright.config.js';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));

export default {
  ...base,
  testDir: '.',
  testMatch: 'capturas.spec.js',
  outputDir: '../../test-results/evidencias',
  reporter: 'list',
  webServer: base.webServer && {...base.webServer, cwd: root},
};
