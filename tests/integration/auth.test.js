// HU-11: registro, inicio y cierre de sesión seguros (Vitest + Supertest).
import {describe,it,expect,beforeEach,afterEach} from 'vitest';
import {newApp,producer,request,fixToday,restoreTime} from './helpers.js';

describe('HU-11 Autenticación',()=>{
 let app,db;
 beforeEach(()=>{fixToday();({app,db}=newApp());});
 afterEach(()=>{db.close();restoreTime();});

 it('IT-AUTH-01 registra al productor, no devuelve la contraseña y crea una cookie de sesión segura',async()=>{
  const res=await request(app).post('/api/auth/register').send({name:'Ana Pruebas',email:'Ana@Example.com',password:'segura123'}).expect(200);
  expect(res.body).toMatchObject({name:'Ana Pruebas',email:'ana@example.com',profile:{}});
  expect(res.body).not.toHaveProperty('password');
  const cookie=res.headers['set-cookie'][0];
  expect(cookie).toMatch(/^agro_session=[0-9a-f]{64};/);
  expect(cookie).toMatch(/HttpOnly/i);
  expect(cookie).toMatch(/SameSite=Lax/i);
 });

 it('IT-AUTH-02 guarda la contraseña derivada con scrypt y sal, nunca en texto plano',async()=>{
  await request(app).post('/api/auth/register').send({name:'Ana',email:'ana@example.com',password:'segura123'}).expect(200);
  const {password}=db.prepare('SELECT password FROM users').get();
  expect(password).not.toContain('segura123');
  expect(password).toMatch(/^[0-9a-f]{32}:[0-9a-f]{128}$/);
 });

 it.each([
  [{name:'Ana',email:'no-es-correo',password:'segura123'},'correo inválido'],
  [{name:'Ana',email:'ana@example.com',password:'corta'},'contraseña de menos de 8 caracteres'],
  [{name:' ',email:'ana@example.com',password:'segura123'},'nombre vacío'],
  [{email:'ana@example.com'},'sin contraseña']
 ])('IT-AUTH-03 rechaza el registro con %j (%s)',async body=>{
  const res=await request(app).post('/api/auth/register').send(body).expect(400);
  expect(res.body.error).toBeTruthy();
 });

 it('IT-AUTH-04 no permite registrar dos veces el mismo correo, sin distinguir mayúsculas',async()=>{
  await request(app).post('/api/auth/register').send({name:'Ana',email:'ana@example.com',password:'segura123'}).expect(200);
  const res=await request(app).post('/api/auth/register').send({name:'Otra',email:'ANA@example.com',password:'segura123'}).expect(409);
  expect(res.body.error).toBe('Este correo ya está registrado.');
 });

 it('IT-AUTH-05 acepta credenciales correctas y rechaza las incorrectas con el mismo mensaje',async()=>{
  const p=await producer(app,{farm:false});
  const wrong=await request(app).post('/api/auth/login').send({email:p.email,password:'incorrecta'}).expect(401);
  const unknown=await request(app).post('/api/auth/login').send({email:'nadie@example.com',password:'segura123'}).expect(401);
  expect(wrong.body.error).toBe(unknown.body.error);
  const ok=await request(app).post('/api/auth/login').send({email:p.email,password:p.password}).expect(200);
  expect(ok.body.email).toBe(p.email);
 });

 it('IT-AUTH-06 /api/me exige sesión y devuelve al productor autenticado',async()=>{
  await request(app).get('/api/me').expect(401);
  const p=await producer(app,{farm:false,name:'Ana'});
  expect((await p.get('/api/me').expect(200)).body.name).toBe('Ana');
 });

 it('IT-AUTH-07 el cierre de sesión invalida el token en el servidor',async()=>{
  const agent=request.agent(app);
  const res=await agent.post('/api/auth/register').send({name:'Ana',email:'ana@example.com',password:'segura123'}).expect(200);
  const cookie=res.headers['set-cookie'][0].split(';')[0];
  await agent.post('/api/logout').expect(200);
  await request(app).get('/api/me').set('Cookie',cookie).expect(401);
 });

 it('IT-AUTH-08 una sesión vencida (más de 24 h) ya no da acceso',async()=>{
  const p=await producer(app,{farm:false});
  db.prepare('UPDATE sessions SET expires=?').run(Date.now()-1);
  await p.get('/api/me').expect(401);
 });

 it('IT-AUTH-09 bloquea temporalmente tras 20 intentos fallidos, aun con la contraseña correcta',async()=>{
  const p=await producer(app,{farm:false});
  for(let i=0;i<20;i++)await request(app).post('/api/auth/login').send({email:p.email,password:'incorrecta'}).expect(401);
  const res=await request(app).post('/api/auth/login').send({email:p.email,password:p.password}).expect(429);
  expect(res.body.error).toMatch(/15 minutos/);
 });

 it('IT-AUTH-10 rechaza acciones de autenticación desconocidas',async()=>{
  await request(app).post('/api/auth/borrar').send({email:'a@b.co',password:'segura123'}).expect(404);
 });
});
