import {test,expect} from '@playwright/test';
test('fictional timelines branch independently and survive reload',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Alternate Destinies',exact:false}).click();
 await expect(page.getByText('Choose a protagonist')).toBeVisible();
 await page.getByRole('button',{name:'Begin Mira Venn'}).click();
 await expect(page.getByText('The night the water answered')).toBeVisible();
 await page.getByRole('button',{name:'Guide the dock evacuation'}).click();
 await expect(page.getByText('A council summons')).toBeVisible();
 await page.getByRole('button',{name:'Timeline',exact:true}).click();
 await page.getByRole('button',{name:'Fork before The night the water answered'}).click();
 await expect(page.getByText('The night the water answered')).toBeVisible();
 await page.getByRole('button',{name:'Record the anomaly in private'}).click();
 await expect(page.getByText('A rival in the archive')).toBeVisible();
 await page.getByRole('button',{name:'Real Life',exact:true}).click();
 await expect(page.getByRole('textbox',{name:'Character name'})).toBeVisible();
 await page.reload();await page.getByRole('button',{name:'Alternate Destinies',exact:false}).click();
 await expect(page.getByText('2 / 8 occupied')).toBeVisible();
});
