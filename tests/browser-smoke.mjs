import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
try{
 for(const options of [{viewport:{width:1280,height:800}},{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}]){
  const context=await browser.newContext(options);
  const page=await context.newPage();
  const errors=[];page.on('pageerror',err=>errors.push(err.message));
  await page.goto('http://127.0.0.1:8000/');
  await page.locator('#start').click();
  await page.locator('#species-tardigrade').click();
  await page.locator('#diff-relaxed').click();
  await page.locator('#launch').click();
  await page.locator('#controls').waitFor({state:'visible'});
  await page.locator('#special').click();
  await page.waitForFunction(()=>document.querySelector('#special').disabled);
  await page.locator('#boost').click();
  await page.waitForFunction(()=>document.querySelector('#boost').disabled);
  await page.locator('#pause').click();
  await page.locator('#resume').click();
  await page.locator('#pause').click();
  await page.locator('#quit').click();
  await page.locator('#menu').click();
  await page.locator('#lab').click();
  assert.equal(await page.locator('#skin-solar').isDisabled(),true);
  await page.locator('#back').click();
  await page.locator('#daily').click();
  await page.locator('#daily-start').click();
  await page.waitForFunction(()=>document.querySelector('#challenge-progress').textContent.includes('DAILY'));
  await page.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller,{},{timeout:15000});
  await context.setOffline(true);
  await page.reload({waitUntil:'load'});
  await page.locator('#start').waitFor({state:'visible'});
  assert.deepEqual(errors,[]);
  await context.close();
  console.log('Browser smoke passed:',options.viewport);
 }
}finally{await browser.close();}
