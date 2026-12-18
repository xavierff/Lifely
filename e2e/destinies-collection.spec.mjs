import {advanceResolvedYear} from '../tests/destiny-year-helper.mjs';
import {openDestinies} from './mode-navigation.mjs';
import {test,expect} from '@playwright/test';
import {createLife,currentEvent,choose,act} from '../src/destinies/engine.mjs';
test('fictional ending collection persists independently of real life at phone width',async({page})=>{
 await page.setViewportSize({width:390,height:844});let g=createLife('tide','ending-collection');while(currentEvent(g))g=choose(g,currentEvent(g).choices[0].id);while(g.state.alive)g=advanceResolvedYear(g);
 await page.goto('/');await page.evaluate(raw=>{localStorage.setItem('lifely.destinies.v1.slot.1',raw);localStorage.setItem('lifely.destinies.sfx.v1','off')},JSON.stringify(g));await page.reload();
 await openDestinies(page);await page.getByRole('button',{name:'Ending collection',exact:true}).click();await expect(page.getByText(/1\/15 protagonist endings/)).toBeVisible();await page.getByRole('button',{name:'Settings',exact:true}).click();await expect(page.getByRole('button',{name:/Fictional sound: Off/})).toBeVisible();
 await expect(page.getByText('Mira Venn · COLLECTED',{exact:true})).toBeVisible();
});

