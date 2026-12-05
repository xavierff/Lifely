// Exercise the public mode chooser, rather than relying on obsolete onboarding buttons.
export async function openDestinies(page){
 const direct=page.getByRole('button',{name:/Alternate Destinies/});
 if(await direct.count()&&await direct.first().isVisible()){await direct.first().click();return;}
 await page.getByRole('button',{name:'Switch game modes',exact:true}).click();
 await page.getByRole('button',{name:'New Alternate Destinies',exact:true}).click();
}
