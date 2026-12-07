import {defineConfig} from '@playwright/test';
import {existsSync} from 'node:fs';
// Navegador: CHROMIUM_PATH si se define; si no, /usr/bin/chromium cuando existe (Linux); si no, el Chromium propio de Playwright (npx playwright install chromium).
const executablePath=process.env.CHROMIUM_PATH||(existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
// Sin PLAYWRIGHT_BASE_URL, Playwright arranca la app en el puerto 3100 con una base propia (data/e2e.sqlite) para no mezclar datos con la de desarrollo.
const external=process.env.PLAYWRIGHT_BASE_URL;
export default defineConfig({
 testDir:'tests/browser',
 use:{baseURL:external||'http://127.0.0.1:3100',headless:true,launchOptions:{executablePath,args:['--no-sandbox']}},
 reporter:'list',workers:1,
 webServer:external?undefined:{command:'node server/index.js',url:'http://127.0.0.1:3100',reuseExistingServer:true,timeout:60000,env:{PORT:'3100',HMR_PORT:'24700',DATABASE_PATH:'data/e2e.sqlite'}}
});
