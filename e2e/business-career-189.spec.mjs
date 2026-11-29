import {test,expect} from '@playwright/test';
import E from '../src/engine.mjs';
async function restore(page,s){await page.setViewportSize({width:320,height:740});await page.goto('/');await page.evaluate(v=>localStorage.setItem('lifely.save.v2',JSON.stringify(v)),s);await page.reload();}
test('company pricing strategy is visible and persists after reload',async({page})=>{
 let s=E.createLife({seed:189101,name:'Business life',country:0});s.age=35;s.actions=3;s.cash=5000000;s=E.act(s,'business:studio');s=E.act(s,'empire:buy:cafe');s.age++;s.actions=3;await restore(page,s);
 await page.getByRole('tab',{name:'Money',exact:true}).click();const b=page.getByTestId('empire-board');await b.getByTestId('empire-expand').click();await b.getByTestId('empire-price-premium-cafe').click();await expect(b.getByTestId('empire-owned-cafe')).toContainText('Pricing: premium');
 await expect.poll(async()=>page.evaluate(()=>JSON.parse(localStorage.getItem('lifely.save.v2')).empire.companies[0].plan.pricing)).toBe('premium');
 await page.reload();await page.getByRole('tab',{name:'Money',exact:true}).click();await expect(b.getByTestId('empire-owned-cafe')).toContainText('Pricing: premium');expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(322);
});
test('retired player can resume working life without an automatic job or pension',async({page})=>{
 const s=E.createLife({seed:189102,name:'Second chapter',country:0});s.age=65;s.actions=3;s.cash=100000;s.retired=true;s.pension=8000;await restore(page,s);
 await page.getByRole('tab',{name:'Work',exact:true}).click();await page.getByTestId('chapter-expand').click();await page.getByTestId('careerchapter:start:retirement-return').click();await expect(page.getByTestId('career-chapter-board')).toContainText('A second working life');
 await page.getByText('Return to working life',{exact:true}).click();
 await expect.poll(async()=>page.evaluate(()=>{const v=JSON.parse(localStorage.getItem('lifely.save.v2'));return {retired:v.retired,pension:v.pension,job:v.job}})).toEqual({retired:false,pension:0,job:null});
 await page.reload();await page.getByRole('tab',{name:'Work',exact:true}).click();await expect(page.getByTestId('career-chapter-board')).toContainText('A second working life');await expect(page.getByText('Return to working life',{exact:true})).toHaveCount(0);
});
