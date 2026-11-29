import {test,expect} from '@playwright/test';
import E from '../src/engine.mjs';
test('product studio resumes research on a narrow phone and adds exactly one product',async({page})=>{
 let s=E.createLife({seed:190101,name:'Product life',country:0});s.age=35;s.actions=3;s.cash=500000;s=E.act(s,'business:studio');s.business.quality=95;s.business.demand=95;s=E.act(s,'company:lab-start');s.actions=3;
 await page.setViewportSize({width:320,height:740});await page.goto('/');await page.evaluate(v=>localStorage.setItem('lifely.save.v2',JSON.stringify(v)),s);await page.reload();
 await page.getByRole('tab',{name:'Money',exact:true}).click();const board=page.getByTestId('product-launch-board');await expect(board).toContainText('Stage 1/3');
 await board.getByTestId('company:lab-interviews').click();await expect(board).toContainText('Stage 2/3');await expect.poll(async()=>page.evaluate(()=>JSON.parse(localStorage.getItem('lifely.save.v2')).business.launchLab.active.stage)).toBe(1);
 await page.reload();await page.getByRole('tab',{name:'Money',exact:true}).click();await board.getByTestId('company:lab-prototype').click();await board.getByTestId('company:lab-demonstrate').click();await expect(board).toContainText('1 successful launches');await expect(board).toContainText('Core service');
 await expect.poll(async()=>page.evaluate(()=>JSON.parse(localStorage.getItem('lifely.save.v2')).business.products.length)).toBe(1);const result=await page.evaluate(()=>JSON.parse(localStorage.getItem('lifely.save.v2')));expect(result.actions).toBe(0);expect(E.validate(result)).toBe(true);expect(result.cash).toBe(s.cash-result.business.launchLab.records[0].spent);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(322);
});
