import {test,expect} from '@playwright/test';
import E from '../src/engine.mjs';
test('later-life ambition is visible, selectable and saved on a small display',async({page})=>{
 const s=E.createLife({seed:179101,name:'New Chapter'});s.age=62;s.actions=3;s.cash=100000;
 await page.setViewportSize({width:320,height:740});await page.goto('/');await page.evaluate(v=>localStorage.setItem('lifely.save.v2',JSON.stringify(v)),s);await page.reload();
 await page.getByRole('tab',{name:'Work',exact:true}).click();await page.getByTestId('chapter-expand').click();
 await page.getByTestId('careerchapter:start:later-learning').click();const board=page.getByTestId('career-chapter-board');await expect(board).toContainText('Never too late to learn');await expect(board).toContainText('Independent study sessions');
 await expect.poll(async()=>page.evaluate(()=>JSON.parse(localStorage.getItem('lifely.save.v2')).careerChapters.active.id)).toBe('later-learning');
 await page.reload();await page.getByRole('tab',{name:'Work',exact:true}).click();await expect(board).toContainText('Never too late to learn');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(322);
});
