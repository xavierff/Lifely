import {advanceResolvedYear} from '../tests/destiny-year-helper.mjs';
import {openDestinies} from './mode-navigation.mjs';
import {test,expect} from '@playwright/test';
import {createLife,currentEvent,choose,act,endingView} from '../src/destinies/engine.mjs';
test('completed fictional life has an authored ending and biography',async({page})=>{
 let g=createLife('tide','finale-ui');while(currentEvent(g))g=choose(g,currentEvent(g).choices[0].id);
 while(g.state.alive)g=advanceResolvedYear(g);const ending=endingView(g);
 await page.goto('/');await page.evaluate(raw=>localStorage.setItem('lifely.destinies.v1.slot.1',raw),JSON.stringify(g));await page.reload();
 await openDestinies(page);await page.getByRole('button',{name:/Mira Venn timeline/}).click();
 await expect(page.getByText(ending.title,{exact:true})).toBeVisible();await expect(page.getByText(ending.beats[0],{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Read biography',exact:true}).click();await expect(page.getByText('Autobiography',{exact:true})).toBeVisible();
});
test('returning offers are collapsed without hiding annual progress',async({page})=>{
 let g=createLife('echo','pacing-ui');while(currentEvent(g))g=choose(g,currentEvent(g).choices[0].id);for(let i=0;i<24;i++)g=advanceResolvedYear(g);
 await page.goto('/');await page.evaluate(raw=>localStorage.setItem('lifely.destinies.v1.slot.1',raw),JSON.stringify(g));await page.reload();
 await openDestinies(page);await page.getByRole('button',{name:/Ivo Keel timeline/}).click();
 await expect(page.getByRole('button',{name:/Advance one year/})).toBeVisible();await page.getByTestId('destiny-dock-activities').click();await expect(page.getByText(/RETURNING WORLD STORY/)).toHaveCount(3);
 await page.getByRole('button',{name:'Show all 15 available stories'}).click();await expect(page.getByText(/RETURNING WORLD STORY/)).toHaveCount(15);
 await page.getByRole('button',{name:'Show fewer stories'}).click();await expect(page.getByText(/RETURNING WORLD STORY/)).toHaveCount(3);
});

