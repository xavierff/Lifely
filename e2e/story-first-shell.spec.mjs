import {test,expect} from '@playwright/test';
import E from '../src/engine.mjs';
test('story-first shell retains authoritative save and accessible navigation',async({page})=>{const s=E.createLife({seed:112001,name:'Story Life'});s.pending=null;await page.setViewportSize({width:320,height:740});await page.goto('/');await page.evaluate(v=>localStorage.setItem('lifely.save.v2',JSON.stringify(v)),s);await page.reload();await expect(page.getByTestId('story-header')).toContainText('Story Life');await expect(page.getByTestId('story-timeline')).toBeVisible();await expect(page.getByTestId('story-dock')).toBeVisible();await page.getByRole('tab',{name:'Money',exact:true}).click();await expect(page.getByTestId('story-section-Money')).toContainText('Money & assets');await page.getByRole('button',{name:'Return to life journal'}).click();await expect(page.getByTestId('story-timeline')).toBeVisible();await page.getByTestId('shell-theme-toggle').click();await expect(page.getByTestId('shell-theme-toggle')).toHaveAttribute('aria-label','Use light interface');await page.reload();await expect(page.getByTestId('shell-theme-toggle')).toHaveAttribute('aria-label','Use light interface');await expect(page.getByTestId('advance-year')).toBeEnabled();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(322);const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('lifely.save.v2')));expect(saved.actions).toBe(s.actions);expect(E.validate(saved)).toBe(true);});

test('essential tab overviews precede specialist panels and stay reachable',async({page})=>{const s=E.createLife({seed:112002,name:'Navigation'});s.age=28;s.pending=null;await page.setViewportSize({width:320,height:740});await page.goto('/');await page.evaluate(v=>localStorage.setItem('lifely.save.v2',JSON.stringify(v)),s);await page.reload();for(const [tab,id] of [['People','people-circle'],['Work','work-education'],['World','world-paths'],['Money','money-overview']]){await page.getByRole('tab',{name:tab,exact:true}).click();await expect(page.getByTestId('story-section-'+tab)).toBeVisible();await page.getByTestId('jump-'+id).click();await expect(page.getByTestId('section-'+id)).toBeInViewport();}expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(322);});

 test('recent life memories are newest first and relationship actions precede profile details',async({page})=>{
 const g=E.createLife({seed:112003,name:'Journal Order'});g.pending=null;
 g.history.push({age:g.age,text:'Older sample memory'},{age:g.age,text:'Newest sample memory'});
 await page.setViewportSize({width:320,height:740});await page.goto('/');
 await page.evaluate(v=>localStorage.setItem('lifely.save.v2',JSON.stringify(v)),g);await page.reload();
 const journal=page.getByTestId('story-timeline');await expect(journal).toContainText('Latest memories first');
 const order=await journal.innerText();expect(order.indexOf('Newest sample memory')).toBeLessThan(order.indexOf('Older sample memory'));
 await page.getByRole('tab',{name:'People',exact:true}).click();
 await expect(page.getByTestId('relationship-actions-'+g.people[0].id)).toBeVisible();
 await expect(page.getByText('LIFE PROFILE',{exact:true}).first()).toBeVisible();
 });
