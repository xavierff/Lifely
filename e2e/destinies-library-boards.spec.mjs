import {test,expect} from '@playwright/test';
import {createLife,choose,currentEvent,act,workbenchView} from '../src/destinies/engine.mjs';
test('timeline archive can be restored without overwriting another slot',async({page})=>{
 const g=createLife('tide','archive-ui');await page.goto('/');await page.evaluate(raw=>localStorage.setItem('lifely.destinies.v1.slot.1',raw),JSON.stringify(g));await page.reload();
 await page.getByRole('button',{name:/Alternate Destinies/}).click();await page.getByRole('button',{name:'Manage timelines'}).click();
 await page.getByRole('button',{name:'Archive slot 1',exact:true}).click();await page.getByRole('button',{name:'Confirm archive'}).click();await expect(page.getByText('Archived: Mira Venn timeline',{exact:true})).toBeVisible();await expect(page.getByText('0 / 8 occupied')).toBeVisible();
 await page.getByRole('button',{name:/Restore archive 1/}).click();await expect(page.getByText('1 / 8 occupied')).toBeVisible();await page.getByRole('button',{name:/Mira Venn timeline/}).first().click();await expect(page.getByText('The night the water answered',{exact:true})).toBeVisible();
});
test('evidence board persists a selection after reload',async({page})=>{
 let g=createLife('echo','bench-ui');while(currentEvent(g))g=choose(g,currentEvent(g).choices[0].id);while(!workbenchView(g).ready)g=act(g,'rest');
 await page.goto('/');await page.evaluate(raw=>localStorage.setItem('lifely.destinies.v1.slot.1',raw),JSON.stringify(g));await page.reload();
 await page.getByRole('button',{name:/Alternate Destinies/}).click();await page.getByRole('button',{name:/Ivo Keel timeline/}).click();await page.getByRole('button',{name:/Open interactive specialist board/}).click();await expect(page.getByText('Archive evidence board',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Add Dated original ledger',exact:true}).click();await expect(page.getByText('2 records left',{exact:true})).toBeVisible();
 await page.reload();await page.getByRole('button',{name:/Alternate Destinies/}).click();await page.getByRole('button',{name:/Ivo Keel timeline/}).click();await expect(page.getByText('2 records left',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Add Independent dated receipt',exact:true}).click();await expect(page.getByText('1 records left',{exact:true})).toBeVisible();await page.getByRole('button',{name:'Add Signed review with source references',exact:true}).click();await page.getByRole('button',{name:'Submit specialist board'}).click();await expect(page.getByText('Successful · 9/9',{exact:true})).toBeVisible();
});
