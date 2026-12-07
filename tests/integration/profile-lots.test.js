// HU-01/02 (perfil y finca) y HU-03/04 (lotes) con Vitest + Supertest.
import {describe,it,expect,beforeEach,afterEach} from 'vitest';
import {newApp,producer,createLot,fixToday,restoreTime,PROFILE,LOT,HARVEST} from './helpers.js';

let app,db;
beforeEach(()=>{fixToday();({app,db}=newApp());});
afterEach(()=>{db.close();restoreTime();});

describe('HU-01/02 Perfil del productor y finca',()=>{
 it('IT-PERF-01 guarda productor y finca y los recupera en /api/me',async()=>{
  const p=await producer(app,{farm:false});
  const res=await p.put('/api/profile').send({...PROFILE,farm:'  Finca El Sol  '}).expect(200);
  expect(res.body.profile).toEqual({farm:'Finca El Sol',location:PROFILE.location,area:4,phone:PROFILE.phone});
  expect((await p.get('/api/me')).body.profile.farm).toBe('Finca El Sol');
 });
 it('IT-PERF-02 el teléfono es opcional',async()=>{
  const p=await producer(app,{farm:false});
  const {phone,...withoutPhone}=PROFILE;
  expect((await p.put('/api/profile').send(withoutPhone).expect(200)).body.profile.phone).toBe('');
 });
 it.each([
  [{area:-1}],[{area:0}],[{area:'abc'}],[{area:100001}],[{farm:''}],[{location:' '}],[{name:''}],[{phone:'123'}],[{phone:'abc-defg-hij'}]
 ])('IT-PERF-03 rechaza el perfil con %j',async patch=>{
  const p=await producer(app,{farm:false});
  await p.put('/api/profile').send({...PROFILE,...patch}).expect(400);
  expect((await p.get('/api/me')).body.profile).toEqual({});
 });
});

describe('HU-03/04 Lotes de producción',()=>{
 it('IT-LOTE-01 exige completar la finca antes de crear lotes',async()=>{
  const p=await producer(app,{farm:false});
  const res=await p.post('/api/lots').send(LOT).expect(400);
  expect(res.body.error).toMatch(/Mi perfil/);
 });
 it('IT-LOTE-02 el servidor genera identificadores únicos con formato AT-XXXXXXXX',async()=>{
  const p=await producer(app);
  const ids=new Set();
  for(let i=0;i<15;i++)ids.add((await createLot(p)).id);
  expect(ids.size).toBe(15);
  for(const id of ids)expect(id).toMatch(/^AT-[0-9A-F]{8}$/);
 });
 it('IT-LOTE-03 ignora un identificador enviado por el cliente',async()=>{
  const p=await producer(app);
  expect((await createLot(p,{id:'AT-HACKED00'})).id).not.toBe('AT-HACKED00');
 });
 it.each([
  [{area:0}],[{area:-2}],[{area:'x'}],[{date:'2026-11-02'}],[{date:'2026-02-30'}],[{status:'Abandonado'}],[{name:''}],[{name:'x'.repeat(81)}],[{crop:' '}]
 ])('IT-LOTE-04 rechaza el lote con %j',async patch=>{
  const p=await producer(app);
  await p.post('/api/lots').send({...LOT,...patch}).expect(400);
  expect((await p.get('/api/lots')).body).toEqual([]);
 });
 it('IT-LOTE-05 acepta como fecha de inicio el día de hoy (valor límite)',async()=>{
  const p=await producer(app);
  await p.post('/api/lots').send({...LOT,date:'2026-11-01'}).expect(201);
 });
 it('IT-LOTE-06 consulta y actualiza un lote conservando su identificador',async()=>{
  const p=await producer(app);
  const lot=await createLot(p);
  const res=await p.put('/api/lots/'+lot.id).send({...LOT,name:'Lote actualizado',status:'En cosecha'}).expect(200);
  expect(res.body).toMatchObject({id:lot.id,name:'Lote actualizado',status:'En cosecha'});
  expect((await p.get('/api/lots')).body).toEqual([res.body]);
 });
 it('IT-LOTE-07 devuelve 404 al editar un lote inexistente',async()=>{
  const p=await producer(app);
  await p.put('/api/lots/AT-00000000').send(LOT).expect(404);
 });
 it('IT-LOTE-08 no permite mover la fecha de inicio después de eventos registrados',async()=>{
  const p=await producer(app);
  const lot=await createLot(p);
  await p.post(`/api/lots/${lot.id}/events`).send(HARVEST).expect(201);
  await p.put('/api/lots/'+lot.id).send({...LOT,date:'2026-10-02'}).expect(400);
  await p.put('/api/lots/'+lot.id).send({...LOT,date:'2026-10-01'}).expect(200);
 });
 it('IT-LOTE-09 guarda texto con caracteres de SQL como dato, sin ejecutarlo',async()=>{
  const p=await producer(app);
  const name="Lote'); DROP TABLE lots;--";
  expect((await createLot(p,{name})).name).toBe(name);
  expect((await p.get('/api/lots')).body).toHaveLength(1);
 });
});
