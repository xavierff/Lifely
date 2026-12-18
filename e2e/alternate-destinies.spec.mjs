import {openDestinies} from './mode-navigation.mjs';
import {test,expect} from '@playwright/test';
test('fictional timelines branch independently and survive reload',async({page})=>{
 await page.goto('/');await openDestinies(page);
 await expect(page.getByText('Choose a protagonist',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Begin Mira Venn'}).click();
 await expect(page.getByText('The night the water answered')).toBeVisible();await expect(page.getByTestId('fictional-defining-chapter')).toContainText('WHAT WILL YOU CHOOSE?');const stats=page.getByTestId('fictional-stats-toggle');await expect(stats).toHaveAttribute('aria-expanded','false');await expect(page.getByTestId('fictional-stat-details')).toHaveCount(0);await stats.click();await expect(stats).toHaveAttribute('aria-expanded','true');await expect(page.getByTestId('fictional-stat-details')).toBeVisible();await stats.click();await expect(page.getByTestId('fictional-stat-details')).toHaveCount(0);
 await page.getByRole('button',{name:'Guide the dock evacuation'}).click();
 await expect(page.getByText('A council summons')).toBeVisible();
 await page.getByRole('button',{name:'Timeline',exact:true}).click();
 await page.getByRole('button',{name:'Fork before The night the water answered'}).click();
 await expect(page.getByText('The night the water answered')).toBeVisible();
 await page.getByRole('button',{name:'Record the anomaly in private'}).click();
 await expect(page.getByText('A rival in the archive')).toBeVisible();
 await page.getByTestId('destiny-menu-button').click();await page.getByRole('button',{name:/Real Life/}).click();
 await expect(page.getByRole('textbox',{name:'Character name'})).toBeVisible();
 await page.reload();await openDestinies(page);
 await expect(page.getByText('2 / 8 occupied')).toBeVisible();
});

test('existing realistic save remains byte-identical across fictional play',async({page})=>{
 await page.goto('/');await page.getByRole('textbox',{name:'Character name'}).fill('Real Baseline');
 await page.getByRole('button',{name:'Begin my life'}).click();await expect(page.getByTestId('story-header')).toBeVisible();
 const original=await page.evaluate(()=>localStorage.getItem('lifely.save.v2'));expect(original).toBeTruthy();
 await page.getByText('More',{exact:true}).click();await openDestinies(page);
 await page.getByRole('button',{name:/Begin Sera Anvik/}).click();await expect(page.getByText('An unexpected oath')).toBeVisible();
 await page.getByRole('button',{name:'Promise an elected assembly'}).click();await expect(page.getByText('The first public debate')).toBeVisible();
 await page.getByTestId('destiny-menu-button').click();await page.getByRole('button',{name:/Real Life/}).click();await expect(page.getByText('Real Baseline',{exact:true})).toBeVisible();
 expect(await page.evaluate(()=>localStorage.getItem('lifely.save.v2'))).toBe(original);
});


test('Age Up immediately opens a saved annual decision, blocks skipping it, and returns its consequence',async({page})=>{
 const {createLife,currentEvent,choose}=await import('../src/destinies/engine.mjs');
 let g=createLife('tide','yearly-ui');while(currentEvent(g))g=choose(g,currentEvent(g).choices[0].id);
 await page.setViewportSize({width:390,height:844});await page.goto('/');
 await page.evaluate(raw=>localStorage.setItem('lifely.destinies.v1.slot.1',raw),JSON.stringify(g));await page.reload();
 await openDestinies(page);await page.getByRole('button',{name:/Mira Venn timeline/}).click();
 const age=page.getByTestId('destiny-advance-year');
 await expect(age).toBeEnabled();await age.click();
 await expect(page.getByTestId('destiny-annual-decision')).toContainText('YEARLY DECISION');
 await expect(page.getByText('The bell that rang at noon',{exact:true})).toBeVisible();
 await expect(age).toBeDisabled();
 await page.reload();await openDestinies(page);await page.getByRole('button',{name:/Mira Venn timeline/}).click();
 await expect(page.getByTestId('destiny-annual-decision')).toBeVisible();
 await page.getByRole('button',{name:'Hear the apprentice out',exact:true}).click();
 await expect(page.getByTestId('destiny-story-journal')).toContainText('I listened and helped the apprentice learn the system.');
 await expect(age).toBeEnabled();await age.click();
 await expect(page.getByTestId('destiny-annual-decision')).toBeVisible();
 await expect(page.getByText(/The apprentice remembers being taken seriously/)).toBeVisible();
});
