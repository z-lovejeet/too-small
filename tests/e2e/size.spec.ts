import {test,expect} from '@playwright/test'

for(const [width,card] of [[320,298],[360,298],[375,326],[393,326],[412,350]] as const){
 test('card and real ring at '+width,async({page})=>{
  await page.setViewportSize({width,height:667})
  await page.goto('/too-small/#/ring')
  const slider=page.getByRole('slider')
  await expect(slider).toBeVisible({timeout:2000})
  await slider.fill(String(card-1))
  await page.getByRole('button',{name:'Wider'}).click()
  await expect(slider).toHaveValue(String(card))
  await expect(page.locator('.card')).toHaveCSS('width',card+'px')
  await page.getByText('Both sides match',{exact:true}).click()
  const ring=page.getByRole('img',{name:'Red ring'})
  await expect(ring).toBeInViewport({ratio:1})
  expect(Math.abs((await ring.boundingBox())!.width-49*card/53.98)).toBeLessThan(.1)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
  await page.reload()
  await expect(ring).toBeVisible()
  await page.evaluate(()=>{const key='tooSmall.scale.v1';const s=JSON.parse(localStorage.getItem(key)!);s.dpr++;localStorage.setItem(key,JSON.stringify(s))})
  await page.reload()
  await expect(slider).toBeVisible()
 })
}
