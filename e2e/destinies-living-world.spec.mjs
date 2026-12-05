import {openDestinies} from './mode-navigation.mjs';
import {test,expect} from '@playwright/test';
test('fictional specialist project persists across browser reload and real life stays available',async({page})=>{
 await page.goto('/');await openDestinies(page);await page.getByRole('button',{name:/Begin Mira Venn/}).click();
 for(const choice of ['Guide the dock evacuation','Accept a public service contract','Fund an early warning network','Give the districts shared control','Open an apprenticeship school','Redesign the training around safe limits'])await page.getByRole('button',{name:choice,exact:true}).click();
 await page.getByTestId('destiny-dock-activities').click();await page.getByRole('button',{name:/Begin specialist project/}).click();await expect(page.getByText('Read the pressure wave')).toBeVisible();
 await page.getByRole('button',{name:'Calibrate and compare both gauges'}).click();await expect(page.getByText('Allocate gate capacity')).toBeVisible();
 await page.reload();await openDestinies(page);await page.getByRole('button',{name:/Mira Venn timeline/}).click();
 await expect(page.getByText('Allocate gate capacity')).toBeVisible();await page.getByRole('button',{name:'Reserve capacity for occupied homes'}).click();await page.getByRole('button',{name:'Confirm downstream safety before release'}).click();
 await page.getByRole('button',{name:'World',exact:true}).click();await expect(page.getByText('Specialist success',{exact:true})).toBeVisible();await expect(page.getByText('Autonomous residents')).toBeVisible();
});
