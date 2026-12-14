import { createApp, serveClient } from './app.js';
import { mkdirSync } from 'node:fs';
mkdirSync('data',{recursive:true});
const production=process.env.NODE_ENV==='production';
// DEF-04: la CSP solo se omite en desarrollo, donde Vite inyecta scripts en línea.
const {app}=createApp(process.env.DATABASE_PATH||'data/agrotrack.sqlite',{csp:production});
// Responder antes de que la navegación SPA de Vite convierta una ruta de datos inexistente en HTML.
app.get(/^\/(?:data(?:\/|$)|@fs\/.*\.sqlite(?:-[^/]*)?$)/i, (_req, res) => res.sendStatus(404));
if(production)serveClient(app,'dist');
else {const {createServer}=await import('vite');const vite=await createServer({server:{middlewareMode:true,watch:{ignored:['**/.vs/**']},hmr:{port:Number(process.env.HMR_PORT||24678)},fs:{deny:['**/.git/**','**/data/**','**/*.sqlite*','**/.env*']}},appType:'spa'});app.use(vite.middlewares);}
const port=Number(process.env.PORT||3000);app.listen(port,'0.0.0.0',()=>console.log(`AgroTrack CR iniciado en puerto ${port}`));
