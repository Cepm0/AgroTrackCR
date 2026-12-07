// Utilidades compartidas por las pruebas de integración (Vitest + Supertest).
// Cada prueba crea su propia aplicación con una base SQLite en memoria, así que las pruebas son independientes.
import request from 'supertest';
import {vi} from 'vitest';
import {createApp} from '../../server/app.js';

// "Hoy" fijo para que las reglas de fechas den el mismo resultado en cualquier día que se ejecuten.
export const TODAY='2026-11-01';
export function fixToday(){vi.useFakeTimers({toFake:['Date']});vi.setSystemTime(new Date(`${TODAY}T18:00:00Z`));}
export function restoreTime(){vi.useRealTimers();}

export const PROFILE={name:'Productor Uno',farm:'Finca El Sol',location:'Heredia, Costa Rica',area:4,phone:'8888 8888'};
export const LOT={name:'Lote La Paz',crop:'Café',area:1.5,date:'2026-09-01',status:'En producción'};
export const HARVEST={type:'Cosecha',date:'2026-10-01',quantity:125,unit:'kg',description:'Recolección de café maduro'};

export function newApp(){return createApp();}

let counter=0;
// Registra un productor y devuelve un agente de Supertest que conserva la cookie de sesión.
export async function producer(app,{farm=true,name='Productor Uno',password='segura123'}={}){
 const agent=request.agent(app);
 const email=`productor${++counter}@example.com`;
 await agent.post('/api/auth/register').send({name,email,password}).expect(200);
 if(farm)await agent.put('/api/profile').send({...PROFILE,name}).expect(200);
 return Object.assign(agent,{email,password});
}

export async function createLot(agent,data={}){return (await agent.post('/api/lots').send({...LOT,...data}).expect(201)).body;}

export {request};
