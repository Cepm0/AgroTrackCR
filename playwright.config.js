import {defineConfig} from '@playwright/test';
import {existsSync} from 'node:fs';
// En CI se usa el Chromium de Playwright. Localmente puede usarse el Chromium del sistema.
const ci=process.env.CI==='true';
const executablePath=process.env.CHROMIUM_PATH||(!ci&&existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
// Sin PLAYWRIGHT_BASE_URL, Playwright arranca la app en el puerto 3100 con una base propia (data/e2e.sqlite) para no mezclar datos con la de desarrollo.
const external=process.env.PLAYWRIGHT_BASE_URL;
export default defineConfig({
 testDir:'tests/browser',
 outputDir:'test-results/playwright',
 use:{baseURL:external||'http://127.0.0.1:3100',headless:true,screenshot:'only-on-failure',trace:'retain-on-failure',launchOptions:{executablePath,args:['--no-sandbox']}},
 reporter:ci?[
  ['list'],
  ['html',{open:'never'}],
  ['junit',{outputFile:'test-results/playwright.xml'}]
 ]:'list',
 workers:1,
 webServer:external?undefined:{command:'node server/index.js',url:'http://127.0.0.1:3100',reuseExistingServer:!ci,timeout:60000,env:{PORT:'3100',HMR_PORT:'24700',DATABASE_PATH:'data/e2e.sqlite'}}
});
