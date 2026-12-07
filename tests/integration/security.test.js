// HU-12 (cada productor accede solo a sus registros) y controles generales de seguridad (Vitest + Supertest).
import {describe,it,expect,beforeEach,afterEach} from 'vitest';
import {newApp,producer,createLot,request,fixToday,restoreTime,LOT,HARVEST} from './helpers.js';

let app,db;
beforeEach(()=>{fixToday();({app,db}=newApp());});
afterEach(()=>{db.close();restoreTime();});

describe('HU-12 Aislamiento entre productores',()=>{
 let owner,intruder,lot,animal;
 beforeEach(async()=>{
  owner=await producer(app,{name:'Dueño'});intruder=await producer(app,{name:'Intruso'});
  lot=await createLot(owner);
  await owner.post(`/api/lots/${lot.id}/events`).send(HARVEST).expect(201);
  animal=(await owner.post('/api/animals').send({name:'Luna',tag:'CR-001',species:'Bovino',sex:'Hembra',date:'2026-09-01',status:'Activo'}).expect(201)).body;
 });
 it('IT-SEG-01 otro productor no ve lotes, eventos ni animales ajenos en sus listados',async()=>{
  expect((await intruder.get('/api/lots')).body).toEqual([]);
  expect((await intruder.get('/api/events')).body).toEqual([]);
  expect((await intruder.get('/api/animals')).body).toEqual([]);
 });
 it.each([
  ['GET','/api/lots/:lot/report'],
  ['PUT','/api/lots/:lot'],
  ['POST','/api/lots/:lot/events'],
  ['GET','/api/animals/:animal/events'],
  ['GET','/api/animals/:animal/report'],
  ['PUT','/api/animals/:animal'],
  ['POST','/api/animals/:animal/events']
 ])('IT-SEG-02 %s %s de otro productor responde 404 (no revela que existe)',async(method,template)=>{
  const url=template.replace(':lot',lot.id).replace(':animal',animal.id);
  const body=url.includes('/events')?{type:'Otro',date:'2026-10-01',description:'Acceso indebido'}:url.includes('animals')?{name:'X',tag:'X',species:'Bovino',sex:'Hembra',date:'2026-09-01',status:'Activo'}:{...LOT,name:'Ataque'};
  await intruder[method.toLowerCase()](url).send(body).expect(404);
 });
 it('IT-SEG-03 los intentos del intruso no modifican los datos del dueño',async()=>{
  await intruder.put('/api/lots/'+lot.id).send({...LOT,name:'Ataque'});
  await intruder.post(`/api/lots/${lot.id}/events`).send(HARVEST);
  expect((await owner.get('/api/lots')).body[0].name).toBe(LOT.name);
  expect((await owner.get('/api/events')).body).toHaveLength(1);
 });
});

describe('Controles de seguridad de la API',()=>{
 it.each([
  ['GET','/api/me'],['POST','/api/logout'],['PUT','/api/profile'],['GET','/api/lots'],['POST','/api/lots'],['GET','/api/events'],['GET','/api/animals'],['POST','/api/animals']
 ])('IT-SEG-04 %s %s sin sesión responde 401',async(method,url)=>{
  const res=await request(app)[method.toLowerCase()](url).send({}).expect(401);
  expect(res.body.error).toBe('Inicia sesión para continuar.');
 });
 it('IT-SEG-05 un token inventado no da acceso',async()=>{
  await request(app).get('/api/lots').set('Cookie','agro_session='+'0'.repeat(64)).expect(401);
 });
 it('IT-SEG-06 rechaza escrituras con un Origin de otro sitio (CSRF)',async()=>{
  const p=await producer(app);
  const res=await p.post('/api/lots').set('Origin','https://sitio-malicioso.example').send(LOT).expect(403);
  expect(res.body.error).toBe('Origen no permitido.');
  expect((await p.get('/api/lots')).body).toEqual([]);
 });
 it('IT-SEG-07 responde 400 a un JSON mal formado sin exponer detalles internos',async()=>{
  const res=await request(app).post('/api/auth/login').set('Content-Type','application/json').send('{"email":').expect(400);
  expect(res.body).toEqual({error:'Solicitud inválida.'});
 });
 it('IT-SEG-08 rechaza cuerpos de más de 40 kB con 413',async()=>{
  const p=await producer(app);
  const res=await p.post('/api/lots').send({...LOT,name:'x'.repeat(50000)}).expect(413);
  expect(res.body.error).toBeTruthy();
 });
 it('IT-SEG-09 envía cabeceras de seguridad y oculta la tecnología del servidor',async()=>{
  const res=await request(app).get('/api/me');
  expect(res.headers['x-content-type-options']).toBe('nosniff');
  expect(res.headers['referrer-policy']).toBe('same-origin');
  expect(res.headers).not.toHaveProperty('x-powered-by');
 });
});
