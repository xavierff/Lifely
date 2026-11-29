import {test,expect} from '@playwright/test';
import {createLife,choose,currentEvent,act,playFamily} from '../src/destinies/engine.mjs';
test('family panel preserves courtship and adoption after reload',async({page})=>{
 let g=createLife('tide','family-ui');while(currentEvent(g))g=choose(g,currentEvent(g).choices[0].id);
 const wait=()=>{for(let j=0;j<3;j++)g=act(g,'rest')};for(let j=0;j<2;j++){g=playFamily(g,'meet:companion-1');wait()}g=playFamily(g,'date:companion-1');wait();for(let j=0;j<3;j++){g=playFamily(g,'care:companion-1');wait()}while(g.state.stats.wealth<25)g=act(g,'career');g=playFamily(g,'marry:companion-1');
 await page.goto('/');await page.evaluate(raw=>localStorage.setItem('lifely.destinies.v1.slot.1',raw),JSON.stringify(g));await page.reload();
 await page.getByRole('button',{name:/Alternate Destinies/}).click();await page.getByRole('button',{name:/Mira Venn timeline/}).click();await page.getByRole('button',{name:'Family',exact:true}).click();
 await page.getByRole('button',{name:/Welcome a child together/}).click();await expect(page.getByText('Noa Venn',{exact:true})).toBeVisible();await page.reload();await page.getByRole('button',{name:/Alternate Destinies/}).click();await page.getByRole('button',{name:/Mira Venn timeline/}).click();await page.getByRole('button',{name:'Family',exact:true}).click();await expect(page.getByText('Noa Venn',{exact:true})).toBeVisible();
});
