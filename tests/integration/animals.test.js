// Ampliación de animales (AN-01 a AN-05) con Vitest + Supertest.
import {describe,it,expect,beforeEach,afterEach} from 'vitest';
import {newApp,producer,fixToday,restoreTime} from './helpers.js';

const ANIMAL={name:'Luna',tag:'cr-001',species:'Bovino',breed:'Jersey',sex:'Hembra',date:'2026-09-01',birthDate:'2024-01-01',status:'Activo',weight:380};
let app,db,p;
beforeEach(async()=>{fixToday();({app,db}=newApp());p=await producer(app);});
afterEach(()=>{db.close();restoreTime();});
const create=async(data={})=>(await p.post('/api/animals').send({...ANIMAL,...data}).expect(201)).body;

describe('AN-01 Registro y edición de animales',()=>{
 it('IT-AN-01 exige la finca registrada',async()=>{
  const sinFinca=await producer(app,{farm:false});
  await sinFinca.post('/api/animals').send(ANIMAL).expect(400);
 });
 it('IT-AN-02 guarda el animal con la identificación normalizada en mayúsculas',async()=>{
  const a=await create();
  expect(a).toMatchObject({tag:'CR-001',name:'Luna',weight:380});
  expect(a.id).toMatch(/^AN-/);
  expect((await p.get('/api/animals')).body).toEqual([a]);
 });
 it('IT-AN-03 la identificación es única por productor, pero dos productores pueden repetirla',async()=>{
  await create();
  await p.post('/api/animals').send({...ANIMAL,tag:' CR-001 '}).expect(409);
  const otro=await producer(app);
  await otro.post('/api/animals').send(ANIMAL).expect(201);
 });
 it('IT-AN-04 se puede editar y el peso vacío se guarda como null',async()=>{
  const a=await create();
  const res=await p.put('/api/animals/'+a.id).send({...ANIMAL,name:'Luna Actualizada',weight:''}).expect(200);
  expect(res.body).toMatchObject({id:a.id,name:'Luna Actualizada',weight:null});
 });
});

describe('AN-02 Validación de la ficha',()=>{
 it.each([
  [{weight:-1}],[{weight:0}],[{weight:true}],[{weight:100001}],[{date:'2026-11-02'}],[{birthDate:'2026-10-01'}],[{species:'Dragón'}],[{tag:' '}],[{status:'Perdido'}],[{sex:'Otro'}],[{notes:'x'.repeat(1001)}]
 ])('IT-AN-05 rechaza %j',async patch=>{
  await p.post('/api/animals').send({...ANIMAL,tag:'nuevo',...patch}).expect(400);
 });
});

describe('AN-03/04 Eventos e informe del animal',()=>{
 let a,path;
 beforeEach(async()=>{a=await create();path=`/api/animals/${a.id}/events`;});
 it.each([
  [{type:'Vacunación',date:'2026-08-01',description:'Antes del ingreso'}],
  [{type:'No válido',date:'2026-10-01',description:'Prueba'}],
  [{type:'Vacunación',date:'2026-10-01',description:'Prueba',weight:-1}],
  [{type:'Vacunación',date:'2026-10-01',description:' '}],
  [{type:'Vacunación',date:'2026-11-02',description:'Futuro'}]
 ])('IT-AN-06 rechaza el evento %j',async event=>{
  await p.post(path).send(event).expect(400);
 });
 it('IT-AN-07 el historial y el reporte ordenan los eventos cronológicamente',async()=>{
  await p.post(path).send({type:'Revisión veterinaria',date:'2026-10-20',description:'Revisión',weight:385}).expect(201);
  await p.post(path).send({type:'Vacunación',date:'2026-09-15',description:'Vacuna'}).expect(201);
  expect((await p.get(path)).body.map(e=>e.date)).toEqual(['2026-09-15','2026-10-20']);
  const report=(await p.get(`/api/animals/${a.id}/report`).expect(200)).body;
  expect(report.animal.name).toBe('Luna');
  expect(report.producer.profile.farm).toBe('Finca El Sol');
  expect(report.events.map(e=>e.type)).toEqual(['Vacunación','Revisión veterinaria']);
 });
 it('IT-AN-08 no permite mover el ingreso después de eventos existentes',async()=>{
  await p.post(path).send({type:'Vacunación',date:'2026-09-15',description:'Vacuna'}).expect(201);
  await p.put('/api/animals/'+a.id).send({...ANIMAL,date:'2026-09-16'}).expect(400);
 });
 it('IT-AN-09 el peso observado del evento no cambia el peso de referencia de la ficha',async()=>{
  await p.post(path).send({type:'Revisión veterinaria',date:'2026-10-20',description:'Pesaje',weight:400}).expect(201);
  expect((await p.get('/api/animals')).body[0].weight).toBe(380);
 });
});
