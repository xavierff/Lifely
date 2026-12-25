import {test,expect} from '@playwright/test';
import E from '../src/engine.mjs';

for (const width of [320,375]) {
 test('Mandarin Journey layout at '+width+'px',async({page},testInfo)=>{
  const classic=E.createLife({name:'Classic Keeper',seed:401});
  const life=E.createLife({name:'Age Four Learner',seed:402});
  life.age=4;life.pending=null;
  await page.setViewportSize({width,height:740});
  await page.goto('/');
  await page.evaluate(({classic,life})=>{
   localStorage.setItem('lifely.save.v2',JSON.stringify(classic));
   localStorage.setItem('lifely.mandarin.save.v1',JSON.stringify(life));
  },{classic,life});
  await page.reload();
  await page.getByRole('button',{name:'Switch game modes'}).click();
  await page.getByRole('button',{name:'Load Mandarin Life saves',exact:true}).click();
  await page.getByTestId('load-mandarin-1').click();
  const screen=page.getByTestId('mandarin-experience');
  const toolbar=screen.getByTestId('mandarin-toolbar');
  const timeline=screen.getByTestId('story-timeline');
  await expect(toolbar).toBeVisible();
  await expect(timeline).toBeVisible();
  await page.screenshot({path:testInfo.outputPath('mandarin-'+width+'-story.png')});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+2);
  const story=await timeline.boundingBox();
  expect(story).not.toBeNull();
  expect(Math.min(story.y+story.height,740)-Math.max(story.y,0)).toBeGreaterThan(0);
  await toolbar.getByRole('button',{name:'Vocabulary',exact:true}).click();
  await expect(page.getByText('My vocabulary',{exact:true})).toBeVisible();
  await page.waitForTimeout(700); // Allow native/web modal fade to settle before normal capture.
  await page.screenshot({path:testInfo.outputPath('mandarin-'+width+'-vocabulary-settled.png'),animations:'allow'});
  await page.screenshot({path:testInfo.outputPath('mandarin-'+width+'-vocabulary-deterministic.png'),animations:'disabled'});
  await page.getByRole('button',{name:'Close Mandarin panel'}).click();
  await toolbar.getByRole('button',{name:'Learning tools',exact:true}).click();
  await expect(page.getByText('Your Mandarin learning tools',{exact:true})).toBeVisible();
  await page.waitForTimeout(700); // Allow native/web modal fade to settle before normal capture.
  await page.screenshot({path:testInfo.outputPath('mandarin-'+width+'-tools-settled.png'),animations:'allow'});
  await page.screenshot({path:testInfo.outputPath('mandarin-'+width+'-tools-deterministic.png'),animations:'disabled'});
  await page.getByRole('button',{name:'Conversations',exact:true}).click();
  await expect(page.getByText('Everyday conversations',{exact:true})).toBeVisible();
  await page.waitForTimeout(700); // Allow native/web modal fade to settle before normal capture.
  await page.screenshot({path:testInfo.outputPath('mandarin-'+width+'-conversations-settled.png'),animations:'allow'});
  await page.screenshot({path:testInfo.outputPath('mandarin-'+width+'-conversations-deterministic.png'),animations:'disabled'});
  await page.getByRole('button',{name:'Close Mandarin panel'}).click();
  await expect(timeline).toBeVisible();
  await expect(screen.getByTestId('story-header')).toContainText('Age Four Learner');
 });
}
