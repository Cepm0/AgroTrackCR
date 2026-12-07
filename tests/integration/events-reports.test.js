// HU-05/06/07 (eventos), HU-08 (historial) y HU-09 (reporte) con Vitest + Supertest.
import {describe,it,expect,beforeEach,afterEach} from 'vitest';
import {newApp,producer,createLot,fixToday,restoreTime,PROFILE,HARVEST} from './helpers.js';

let app,db,p,lot,path;
beforeEach(async()=>{fixToday();({app,db}=newApp());p=await producer(app);lot=await createLot(p);path=`/api/lots/${lot.id}/events`;});
afterEach(()=>{db.close();restoreTime();});

describe('HU-05 Registro de cosechas',()=>{
 it('IT-EVT-01 guarda una cosecha válida y la relaciona con el lote',async()=>{
  const res=await p.post(path).send(HARVEST).expect(201);
  expect(res.body).toMatchObject({lotId:lot.id,type:'Cosecha',date:'2026-10-01',quantity:125,unit:'kg'});
  expect(db.prepare('SELECT lot_id FROM events WHERE id=?').get(res.body.id).lot_id).toBe(lot.id);
 });
 it.each([[-1],[0],['abc'],[''],[null]])('IT-EVT-02 rechaza la cantidad %j',async quantity=>{
  await p.post(path).send({...HARVEST,quantity}).expect(400);
 });
 it.each([['lb'],[''],[undefined]])('IT-EVT-03 rechaza la unidad %j',async unit=>{
  await p.post(path).send({...HARVEST,unit}).expect(400);
 });
 it.each([
  ['2026-02-30','fecha inexistente'],['2026-11-02','fecha futura'],['2026-08-31','anterior al inicio del lote'],['01/10/2026','formato incorrecto']
 ])('IT-EVT-04 rechaza la fecha %s (%s)',async date=>{
  await p.post(path).send({...HARVEST,date}).expect(400);
 });
 it('IT-EVT-05 acepta el día de inicio del lote y el día de hoy (valores límite)',async()=>{
  await p.post(path).send({...HARVEST,date:'2026-09-01'}).expect(201);
  await p.post(path).send({...HARVEST,date:'2026-11-01'}).expect(201);
 });
 it('IT-EVT-06 rechaza un tipo de evento desconocido o sin descripción',async()=>{
  await p.post(path).send({...HARVEST,type:'Venta'}).expect(400);
  await p.post(path).send({...HARVEST,description:'   '}).expect(400);
 });
 it('IT-EVT-07 devuelve 404 si el lote no existe',async()=>{
  await p.post('/api/lots/AT-00000000/events').send(HARVEST).expect(404);
 });
});

describe('HU-06 Aplicación de insumos',()=>{
 it('IT-EVT-08 exige el nombre del insumo',async()=>{
  const res=await p.post(path).send({...HARVEST,type:'Insumo'}).expect(400);
  expect(res.body.error).toBe('Indica el insumo utilizado.');
 });
 it('IT-EVT-09 guarda fecha, insumo y cantidad aplicada',async()=>{
  const res=await p.post(path).send({type:'Insumo',date:'2026-09-15',input:' Abono orgánico ',quantity:'20',unit:'kg',description:'Fertilización'}).expect(201);
  expect(res.body).toMatchObject({type:'Insumo',date:'2026-09-15',input:'Abono orgánico',quantity:20,unit:'kg'});
 });
});

describe('HU-07 Otras actividades',()=>{
 it('IT-EVT-10 guarda una actividad con fecha y descripción, sin cantidad',async()=>{
  const res=await p.post(path).send({type:'Actividad',date:'2026-09-10',description:'Poda',quantity:5,unit:'kg'}).expect(201);
  expect(res.body).toMatchObject({type:'Actividad',description:'Poda'});
  expect(res.body).not.toHaveProperty('quantity');
 });
});

describe('HU-08 Historial y HU-09 reporte de trazabilidad',()=>{
 beforeEach(async()=>{
  await p.post(path).send(HARVEST).expect(201);
  await p.post(path).send({type:'Insumo',date:'2026-09-15',input:'Abono',quantity:20,unit:'kg',description:'Fertilización'}).expect(201);
  await p.post(path).send({type:'Actividad',date:'2026-09-10',description:'Poda'}).expect(201);
 });
 it('IT-HIST-01 el historial muestra los eventos del productor del más reciente al más antiguo',async()=>{
  const res=await p.get('/api/events').expect(200);
  expect(res.body.map(e=>e.date)).toEqual(['2026-10-01','2026-09-15','2026-09-10']);
  expect(res.body.every(e=>e.lotId===lot.id)).toBe(true);
 });
 it('IT-REP-01 el reporte incluye lote, productor, finca y eventos del más antiguo al más reciente',async()=>{
  const res=await p.get(`/api/lots/${lot.id}/report`).expect(200);
  expect(res.body.lot).toMatchObject({id:lot.id,name:lot.name,crop:'Café'});
  expect(res.body.producer.profile).toMatchObject({farm:PROFILE.farm,location:PROFILE.location});
  expect(res.body.producer).not.toHaveProperty('password');
  expect(res.body.events.map(e=>e.type)).toEqual(['Actividad','Insumo','Cosecha']);
  expect(new Date(res.body.generatedAt).toISOString()).toBe(res.body.generatedAt);
 });
 it('IT-REP-02 el reporte de un lote sin eventos se genera vacío',async()=>{
  const empty=await createLot(p,{name:'Lote vacío'});
  expect((await p.get(`/api/lots/${empty.id}/report`).expect(200)).body.events).toEqual([]);
 });
 it('IT-REP-03 devuelve 404 para un lote inexistente',async()=>{
  await p.get('/api/lots/AT-00000000/report').expect(404);
 });
});
