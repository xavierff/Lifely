import {test,expect} from '@playwright/test';
import E from '../src/engine.mjs';
test('Mandarin Life uses the realistic engine and saves independently from Classic Life',async({page})=>{
 const classic=E.createLife({name:'Classic Keeper',seed:401}),g=E.createLife({name:'Mandarin Learner',seed:402});g.age=7;g.pending=6;
 await page.goto('/');await page.evaluate(({classic,g})=>{localStorage.setItem('lifely.save.v2',JSON.stringify(classic));localStorage.setItem('lifely.mandarin.save.v1',JSON.stringify(g));},{classic,g});await page.reload();
 const classicScreen=page.getByTestId('classic-experience'),mandarinScreen=page.getByTestId('mandarin-experience');await expect(classicScreen.getByTestId('story-header')).toContainText('Classic Keeper');const original=await page.evaluate(()=>localStorage.getItem('lifely.save.v2'));
 await page.getByRole('button',{name:'Switch game modes'}).click();await page.getByRole('button',{name:'Mandarin Life',exact:true}).click();
 await expect(mandarinScreen.getByTestId('story-header')).toContainText('Mandarin Learner');await expect(mandarinScreen.getByTestId('mandarin-toolbar')).toBeVisible();await expect(mandarinScreen.getByTestId('life-decision')).toContainText('午饭');await expect(mandarinScreen.getByTestId('life-decision')).toContainText('wǔfàn');await expect(mandarinScreen.getByTestId('life-decision')).toContainText('lunch');
 await mandarinScreen.getByTestId('life-decision').getByRole('button',{name:/午饭, wǔfàn, lunch, word details/}).click();await page.getByRole('button',{name:'Save word',exact:true}).click();await page.getByRole('button',{name:'Close Mandarin panel'}).click();
 await mandarinScreen.getByTestId('life-decision').getByRole('button',{name:'Share yours',exact:true}).click();await expect(mandarinScreen.getByTestId('story-timeline')).toBeVisible();
 await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('lifely.mandarin.save.v1')).pending)).toBeNull();
 await page.getByRole('button',{name:'Learning levels',exact:true}).click();await expect(page.getByText('Immersion · In development')).toBeVisible();await page.getByRole('button',{name:'Close Mandarin panel'}).click();
 await page.getByRole('button',{name:'Switch game modes'}).click();await page.getByRole('button',{name:'Classic Life',exact:true}).click();await expect(classicScreen.getByTestId('story-header')).toContainText('Classic Keeper');expect(await page.evaluate(()=>localStorage.getItem('lifely.save.v2'))).toBe(original);
});
