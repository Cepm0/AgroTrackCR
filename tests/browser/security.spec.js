// Prueba de sistema de seguridad (HU-12): dos productores en navegadores separados.
import{test,expect}from'@playwright/test';
test('HU-12: un productor no ve ni puede abrir los lotes de otro productor',async({browser})=>{
 const stamp=Date.now();
 const register=async(name)=>{const ctx=await browser.newContext();const r=await ctx.request.post('/api/auth/register',{data:{name,email:`${name.toLowerCase()}.${stamp}@example.com`,password:'PruebaSegura123'}});expect(r.ok()).toBe(true);expect((await ctx.request.put('/api/profile',{data:{name,farm:`Finca ${name}`,location:'Alajuela',area:3}})).ok()).toBe(true);return ctx;};
 const owner=await register('Duena');const intruder=await register('Intruso');
 const lot=await (await owner.request.post('/api/lots',{data:{name:`Lote Privado ${stamp}`,crop:'Café',area:1,date:'2026-09-01',status:'En producción'}})).json();
 const page=await intruder.newPage();await page.goto('/');
 await expect(page.getByRole('heading',{name:'Hola, Intruso'})).toBeVisible();
 await page.getByRole('button',{name:'Mis lotes',exact:false}).first().click();
 await expect(page.getByText(`Lote Privado ${stamp}`)).toHaveCount(0);
 expect((await intruder.request.get(`/api/lots/${lot.id}/report`)).status()).toBe(404);
 expect((await intruder.request.put(`/api/lots/${lot.id}`,{data:{name:'Ataque',crop:'Café',area:1,date:'2026-09-01',status:'En producción'}})).status()).toBe(404);
 const ownerPage=await owner.newPage();await ownerPage.goto('/');await ownerPage.getByRole('button',{name:'Mis lotes',exact:false}).first().click();
 await expect(ownerPage.getByText(`Lote Privado ${stamp}`,{exact:true})).toBeVisible();
 await owner.close();await intruder.close();
});
