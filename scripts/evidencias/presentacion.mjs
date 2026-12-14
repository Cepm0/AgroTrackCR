// Capturas para la presentación final (docs/presentacion/capturas/).
// No forma parte de la suite de regresión: se ejecuta a mano con
//   node scripts/evidencias/presentacion.mjs [pruebas|github|docs ...]
// Requisitos previos: npm run test:coverage y npx playwright test --reporter=list,html
// (generan test-results/coverage/index.html y playwright-report/index.html).
import {chromium} from '@playwright/test';
import {readFileSync, writeFileSync, mkdirSync, existsSync} from 'node:fs';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {join} from 'node:path';

const root = fileURLToPath(new URL('../../', import.meta.url));
const out = join(root, 'docs/presentacion/capturas');
const tmp = join(root, 'test-results/presentacion');
mkdirSync(out, {recursive: true});
mkdirSync(tmp, {recursive: true});

const REPO = 'https://github.com/Cepm0/AgroTrackCR';
const groups = process.argv.slice(2).length ? process.argv.slice(2) : ['pruebas', 'github', 'docs'];
const missing = [];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s) => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

// Página HTML con el estilo común de las capturas de documentación.
const page = (title, body, extraHead = '') => `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${esc(title)}</title>${extraHead}
<style>body{font:15px/1.45 "Segoe UI",Arial,sans-serif;color:#1d2b24;background:#f7f6f1;margin:0;padding:32px 40px}
h1{font-size:24px;margin:0 0 4px;color:#174d37}p.src{margin:0 0 20px;color:#5b6b62;font-size:13px}
table{border-collapse:collapse;width:100%;background:#fff;box-shadow:0 1px 3px #0001}th,td{border:1px solid #d9ddd5;padding:8px 10px;text-align:left;vertical-align:top}
th{background:#174d37;color:#fff;font-weight:600}tr:nth-child(even) td{background:#f3f5f0}code{background:#eef1ea;padding:1px 4px;border-radius:3px;font-size:13px}
.mermaid{background:#fff;padding:20px;margin-bottom:24px;box-shadow:0 1px 3px #0001}</style></head><body>${body}</body></html>`;

// Extrae la primera tabla Markdown que aparece después del encabezado indicado.
function tableAfter(md, heading) {
  const lines = md.split(/\r?\n/);
  const start = lines.findIndex((l) => l.startsWith(heading));
  if (start < 0) throw new Error(`No se encontró "${heading}"`);
  const rows = [];
  for (let i = start + 1; i < lines.length; i++) {
    if (lines[i].startsWith('#')) break;
    if (lines[i].trim().startsWith('|')) rows.push(lines[i]);
    else if (rows.length) break;
  }
  const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
  const [head, , ...body] = rows;
  return `<table><thead><tr>${cells(head).map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${cells(r).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

const mermaidBlocks = (md) => [...md.matchAll(/```mermaid\r?\n([\s\S]*?)```/g)].map((m) => m[1]);
const mermaidHead = '<script type="module">import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";mermaid.initialize({startOnLoad:false,theme:"neutral"});await mermaid.run();document.body.dataset.listo="1";</script>';

const browser = await chromium.launch();
const ctx = await browser.newContext({viewport: {width: 1440, height: 900}, locale: 'es-CR'});
const tab = await ctx.newPage();

async function shot(name, url, {wait, fullPage = true} = {}) {
  await tab.goto(url, {waitUntil: 'networkidle', timeout: 60000});
  if (wait) await wait();
  await tab.screenshot({path: join(out, name), fullPage});
  console.log('✓', name);
}
async function shotHtml(name, html, opts) {
  const file = join(tmp, name.replace(/\.png$/, '.html'));
  writeFileSync(file, html);
  await shot(name, pathToFileURL(file).href, opts);
}

if (groups.includes('pruebas')) {
  // 20: salida de Vitest con cobertura como terminal oscura.
  const salida = join(root, 'docs/presentacion/salidas/01-test-coverage.txt');
  if (existsSync(salida)) {
    const text = readFileSync(salida, 'utf8').split(/\r?\n/).filter((l) => !/ExperimentalWarning|trace-warnings/.test(l)).join('\n');
    await shotHtml('20-pruebas-vitest.png', `<!doctype html><meta charset="utf-8"><body style="margin:0;background:#0d1117;color:#c9d1d9;font:14px/1.5 Consolas,'Courier New',monospace;padding:24px"><div style="color:#7ee787;margin-bottom:12px">$ npm run test:coverage</div><pre style="margin:0;white-space:pre-wrap">${esc(text)}</pre></body>`);
  } else missing.push('20-pruebas-vitest.png (falta docs/presentacion/salidas/01-test-coverage.txt)');
  const pw = join(root, 'playwright-report/index.html');
  if (existsSync(pw)) await shot('21-pruebas-playwright.png', pathToFileURL(pw).href, {wait: () => tab.waitForSelector('text=/passed|failed/i', {timeout: 20000}).catch(() => {})});
  else missing.push('21-pruebas-playwright.png (no existe playwright-report/index.html)');
  const cov = join(root, 'test-results/coverage/index.html');
  if (existsSync(cov)) await shot('22-cobertura-detalle.png', pathToFileURL(cov).href);
  else missing.push('22-cobertura-detalle.png (no existe test-results/coverage/index.html)');
}

if (groups.includes('github')) {
  const ultima = process.env.ULTIMA_EJECUCION; // id de la última ejecución del pipeline
  const targets = [
    ['30-github-repo.png', REPO],
    ['31-github-commits.png', `${REPO}/commits/main`],
    ['32-github-commits-qa.png', `${REPO}/commits/qa/entrega-final`],
    ['33-github-ramas.png', `${REPO}/branches/all`],
    ['34-github-prs.png', `${REPO}/pulls?q=is%3Apr`],
    ['35-github-pr1.png', `${REPO}/pull/1`],
    ['36-github-pr1-checks.png', `${REPO}/pull/1/checks`],
    ['37-github-actions.png', `${REPO}/actions`],
    ...(ultima ? [['38-github-actions-ejecucion.png', `${REPO}/actions/runs/${ultima}`]] : []),
    ['39-github-contribuidores.png', `${REPO}/graphs/contributors`],
    ['40-github-issues.png', `${REPO}/issues?q=is%3Aissue`],
  ];
  if (!ultima) missing.push('38-github-actions-ejecucion.png (falta ULTIMA_EJECUCION)');
  for (const [name, url] of targets) {
    try {
      await shot(name, url, {wait: async () => {
        if (name.startsWith('39')) await tab.waitForSelector('svg, [data-testid], .graph-canvas', {timeout: 20000}).catch(() => {});
        await tab.waitForTimeout(1500);
      }});
    } catch (e) { missing.push(`${name} (${e.message.split('\n')[0]})`); }
  }
}

if (groups.includes('docs')) {
  const ci = readFileSync(join(root, 'docs/CI_CD.md'), 'utf8');
  const arq = readFileSync(join(root, 'docs/ARQUITECTURA.md'), 'utf8');
  const pruebas = readFileSync(join(root, 'docs/PRUEBAS.md'), 'utf8');
  const listo = () => tab.waitForSelector('body[data-listo="1"]', {timeout: 30000});
  await shotHtml('50-pipeline-diagrama.png', page('Pipeline CI/CD', `<h1>Pipeline "Verificaciones obligatorias"</h1><p class="src">Fuente: docs/CI_CD.md</p>${mermaidBlocks(ci).map((m) => `<pre class="mermaid">${esc(m)}</pre>`).join('')}`, mermaidHead), {wait: listo});
  const arqBlocks = mermaidBlocks(arq);
  if (arqBlocks.length) await shotHtml('51-arquitectura.png', page('Arquitectura', `<h1>Arquitectura de AgroTrack CR</h1><p class="src">Fuente: docs/ARQUITECTURA.md (${arqBlocks.length} diagramas)</p>${arqBlocks.map((m) => `<pre class="mermaid">${esc(m)}</pre>`).join('')}`, mermaidHead), {wait: listo});
  else missing.push('51-arquitectura.png (docs/ARQUITECTURA.md no tiene diagramas mermaid)');
  await shotHtml('52-trazabilidad.png', page('Matriz de trazabilidad', `<h1>Matriz de trazabilidad: requisito → caso de prueba</h1><p class="src">Fuente: docs/PRUEBAS.md §5</p>${tableAfter(pruebas, '## 5.')}`));
  await shotHtml('53-defectos.png', page('Defectos', `<h1>Defectos y observaciones</h1><p class="src">Fuente: docs/PRUEBAS.md §8</p>${tableAfter(pruebas, '## 8.')}`));
}

await browser.close();
if (missing.length) { console.log('\nNo generadas:'); for (const m of missing) console.log('✗', m); }
