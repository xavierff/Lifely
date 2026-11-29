import {test,expect} from '@playwright/test';
import E from '../src/engine.mjs';
import {opportunityYear} from '../src/content/dynamic-opportunities.mjs';
test('a time-limited coaching offer can be accepted and saved on a narrow phone',async({page})=>{
 const s=E.createLife({seed:180101,name:'Opportunity Life'});s.age=30;s.actions=3;s.stats.reputation=40;s.world.sports.wins=3;
 opportunityYear(s,{careers:E.careers,add:()=>{},roll:()=>0},E.countries[s.country]);
 await page.setViewportSize({width:320,height:740});await page.goto('/');await page.evaluate(v=>localStorage.setItem('lifely.save.v2',JSON.stringify(v)),s);await page.reload();
 const board=page.getByTestId('opportunity-board');await expect(board).toContainText('An invitation to coach');await page.getByTestId('opportunity:accept').click();
 await expect.poll(async()=>page.evaluate(()=>JSON.parse(localStorage.getItem('lifely.save.v2')).dynamicOpportunities.records.at(-1)?.status)).toBe('accepted');
 await page.reload();await page.getByTestId('opportunity-history-toggle').click();await expect(board).toContainText('accepted');expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(322);
});
