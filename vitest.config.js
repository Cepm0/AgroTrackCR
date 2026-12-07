// Configuración de Vitest (pruebas unitarias y de integración).
// No es un vite.config: el servidor de desarrollo no la carga.
import {defineConfig} from 'vitest/config';
export default defineConfig({
 test:{
  environment:'node',
  include:['tests/unit/**/*.test.js','tests/integration/**/*.test.js'],
  coverage:{provider:'v8',include:['server/**/*.js'],exclude:['server/index.js'],reporter:['text','html'],reportsDirectory:'test-results/coverage'}
 }
});
