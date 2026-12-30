import {expect,test,type Page} from '@playwright/test'
const tap=(p:Page,name:string)=>p.getByText(name,{exact:true}).first().click()
async function start(p:Page){
 await p.goto('/too-small/')
 await tap(p,'Start')
 await tap(p,'Both sides match')
}
test.beforeEach(async({page})=>{await page.setViewportSize({width:393,height:852})})
test('home to red result',async({page:p})=>{
 await start(p);await tap(p,'Yes, all round')
 await expect(p.getByRole('heading',{name:'Too small.',exact:true})).toBeVisible()
 await tap(p,'Show me the official size')
 await expect(p.locator('circle[stroke-dasharray]')).toBeVisible()
 await tap(p,'Battery'); await tap(p,'I cannot tell')
 await expect(p.getByText(/Swallowed\? Get emergency care now/)).toBeVisible()
})
test('golf ball needs the round ring',async({page:p})=>{
 await start(p);await tap(p,'No, some is hidden');await tap(p,'Round, like a ball or egg')
 await tap(p,'Yes, both sides');await expect(p.getByText('Too small.',{exact:true})).toBeVisible()
})
test('block needs a second answer',async({page:p})=>{
 await start(p);await tap(p,'No, some is hidden');await tap(p,'Long, or like a block')
 await tap(p,'No');await expect(p.getByText('Bigger than the ring.',{exact:true})).toBeVisible()
 await tap(p,'Magnet');await expect(p.getByText(/Two swallowed magnets/)).toBeVisible()
})
test('every Not sure means too small',async({page:p})=>{
 await start(p)
 for(const path of [[],['No, some is hidden'],['No, some is hidden','Round, like a ball or egg'],['No, some is hidden','Long, or like a block']]){
  for(const s of path)await tap(p,s)
  await tap(p,'Not sure')
  await expect(p.getByText('Treat it as too small.')).toBeVisible()
  await tap(p,'Test the next thing')
 }
})
test('help and the ring open offline',async({page:p,context})=>{
 await start(p)
 await p.evaluate(async()=>{await navigator.serviceWorker.ready})
 await context.setOffline(true)
 await p.reload()
 await tap(p,'Choking right now? What to do')
 await expect(p.locator('a[href="tel:112"]')).toBeVisible()
})
test('demo works without a card',async({page:p})=>{
 await p.goto('/too-small/#/demo')
 await tap(p,'Golf ball')
 await expect(p.getByText('Too small.',{exact:true})).toBeVisible()
})
