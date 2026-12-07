// Pruebas unitarias (Vitest) de las reglas de validación compartidas por lotes, eventos y animales.
// Estrategia del entregable: "verificar que el sistema rechace cosechas con cantidades negativas o datos inválidos".
import {describe,it,expect,afterEach,vi} from 'vitest';
import {positiveQuantity,validDate} from '../../server/validation.js';

describe('UT-01 positiveQuantity: cantidades de cosecha, insumo y peso',()=>{
 it.each([-1,-0.5,0,'',' ',null,undefined,true,false,'abc','12kg',NaN,Infinity,'1e999',100000001,[],{}])('rechaza %j',value=>{
  expect(positiveQuantity(value)).toBe(false);
 });
 it.each([0.001,1,25,'25',' 7.5 ',100000000])('acepta %j',value=>{
  expect(positiveQuantity(value)).toBe(true);
 });
 it('aplica el límite superior exacto (valores límite)',()=>{
  expect(positiveQuantity(100000000)).toBe(true);
  expect(positiveQuantity(100000000.01)).toBe(false);
 });
});

describe('UT-02 validDate: fechas reales, formato YYYY-MM-DD y sin fechas futuras',()=>{
 const max='2026-10-26';
 it.each(['2026-02-30','2026-13-01','2026-00-10','2026-1-05','26-01-05','2026/01/05','not-a-date','',null,undefined,20260105])('rechaza %j',value=>{
  expect(validDate(value,max)).toBe(false);
 });
 it('acepta el 29 de febrero solo en años bisiestos',()=>{
  expect(validDate('2024-02-29',max)).toBe(true);
  expect(validDate('2026-02-29',max)).toBe(false);
 });
 it('acepta el día máximo y rechaza el siguiente (valores límite)',()=>{
  expect(validDate('2026-10-26',max)).toBe(true);
  expect(validDate('2026-10-27',max)).toBe(false);
 });
});

describe('UT-03 validDate: "hoy" se calcula en la zona horaria de Costa Rica',()=>{
 afterEach(()=>vi.useRealTimers());
 it('a las 21:30 en Costa Rica (03:30 UTC del día siguiente) mañana sigue siendo futuro',()=>{
  vi.useFakeTimers({toFake:['Date']});vi.setSystemTime(new Date('2026-12-07T03:30:00Z'));
  expect(validDate('2026-12-06')).toBe(true);
  expect(validDate('2026-12-07')).toBe(false);
 });
 it('después de la medianoche en Costa Rica la fecha nueva ya es válida',()=>{
  vi.useFakeTimers({toFake:['Date']});vi.setSystemTime(new Date('2026-12-07T06:30:00Z'));
  expect(validDate('2026-12-07')).toBe(true);
 });
});
