import fs from 'node:fs/promises';
import { chromium, expect } from '@playwright/test';
const output=process.env.REVIEW_OUTPUT || 'tmp/phase-4b';
await fs.mkdir(output,{recursive:true});
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']});
const errors=[],warnings=[],layout=[];
const ids=['audience','ecosystem','opportunities','practice','passport','about','collaborate'];
const watch=page=>{page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(message.type()==='error')errors.push(message.text());if(message.type()==='warning')warnings.push(message.text());});};
async function settle(page){await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(700);}
async function visitAll(page){for(const id of ids){await page.locator(`#${id}`).scrollIntoViewIfNeeded();await page.waitForTimeout(500);}await page.getByRole('contentinfo').scrollIntoViewIfNeeded();await page.waitForTimeout(500);}
try{
 for(const width of [320,375,390,768,1024,1440,1920]){
  const ctx=await browser.newContext({viewport:{width,height:width===1920?1080:900},isMobile:width<768,hasTouch:width<768});
  const page=await ctx.newPage();watch(page);await page.goto('http://127.0.0.1:3000');await settle(page);await visitAll(page);
  await expect(page.getByRole('button',{name:'Start 30 seconds',exact:true})).toBeAttached();
  layout.push(await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,canvasCount:document.querySelectorAll('canvas').length})));
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`overflow ${width}`).toBe(true);
  await page.evaluate(()=>scrollTo(0,0));await settle(page);
  if(width>=1100)await expect(page.locator('.weave-stage')).toHaveAttribute('data-scene-state','interactive',{timeout:30000});
  await page.screenshot({path:`${output}/homepage-${width}.png`,fullPage:true});
  if(width===1440||width===390){
   for(const id of ids)await page.locator(`#${id}`).screenshot({path:`${output}/${width===390?'mobile-':''}section-${id}.png`});
   for(const [selector,name]of [['.hero','hero'],['.closing-section','closing'],['.site-footer','footer']])await page.locator(selector).screenshot({path:`${output}/${width===390?'mobile-':''}section-${name}.png`});
  }
  await ctx.close();console.log(`Reviewed layout ${width}`);
 }
 const ctx=await browser.newContext({viewport:{width:1440,height:900},recordVideo:{dir:output,size:{width:1440,height:900}}});
 const page=await ctx.newPage();watch(page);await page.goto('http://127.0.0.1:3000');await page.waitForTimeout(2400);
 for(const id of ids){await page.locator(`#${id}`).scrollIntoViewIfNeeded();await page.waitForTimeout(1000);}
 await page.locator('#audience').scrollIntoViewIfNeeded();
 for(const title of ['Students','Young professionals','Colleges & institutions','Companies & brands','Community participants','Aspiring entrepreneurs']){
  await page.getByRole('group',{name:'Choose your audience'}).getByRole('button',{name:title,exact:false}).click();await page.waitForTimeout(350);
  await page.locator('#audience').screenshot({path:`${output}/audience-${title.toLowerCase().replaceAll(/[^a-z]+/g,'-')}.png`});
 }
 await page.getByRole('group',{name:'Choose your audience'}).getByRole('button',{name:'Browse for everyone'}).click();
 for(const title of ['Fluency chapters','Connect Circle','Mind Nutrients','Startup Launchpad','University Immersion']){
  await page.getByRole('group',{name:'Explore initiative connections'}).getByRole('button',{name:new RegExp(title)}).click();await page.waitForTimeout(300);
  await page.locator('#ecosystem').screenshot({path:`${output}/ecosystem-${title.toLowerCase().replaceAll(/[^a-z]+/g,'-')}.png`});
 }
 await page.getByRole('group',{name:'Filter opportunities by goal'}).getByRole('button',{name:'Ideas',exact:true}).click();
 await page.locator('#opportunities').screenshot({path:`${output}/opportunity-filter-ideas.png`});
 await page.getByRole('combobox',{name:'Filter opportunities by audience'}).selectOption('companies');
 await page.locator('#opportunities').screenshot({path:`${output}/opportunity-empty.png`});
 await page.getByRole('button',{name:'Reset discovery',exact:true}).click();
 await page.locator('summary').filter({hasText:'Explore Startup Launchpad'}).click();await page.waitForTimeout(250);
 await page.locator('.opportunity-row').filter({hasText:'Startup Launchpad'}).screenshot({path:`${output}/opportunity-details.png`});
 await page.getByRole('group',{name:'Choose your audience'}).getByRole('button',{name:'Students',exact:false}).click();
 await page.locator('#node-launchpad').click();await page.locator('#ecosystem-detail').getByRole('button',{name:'Explore these paths'}).click();await expect(page.locator('.opportunity-row').first()).toHaveAttribute('data-initiative','launchpad');await page.locator('#opportunities').screenshot({path:`${output}/journey-selected-startup.png`});
 await page.locator('.opportunity-row').first().getByRole('button',{name:'Try a related 30-second prompt'}).click();
 const start=page.getByRole('button',{name:'Start 30 seconds',exact:true});await start.scrollIntoViewIfNeeded();await page.locator('#practice').screenshot({path:`${output}/practice-ready.png`});
 await start.click();await page.waitForTimeout(2200);await page.locator('#practice').screenshot({path:`${output}/practice-countdown.png`});
 await page.getByRole('button',{name:'Pause practice',exact:true}).click();await page.locator('#practice').screenshot({path:`${output}/practice-paused.png`});
 await page.getByRole('button',{name:'Resume practice',exact:true}).click();await page.waitForTimeout(29000);
 await expect(page.locator('.practice-controls')).toHaveAttribute('data-timer-state','complete');
 await page.locator('#practice').screenshot({path:`${output}/practice-complete.png`});
 await page.getByRole('button',{name:'See the local demo milestone',exact:true}).click();await expect(page.locator('#passport')).toBeFocused();
 await page.locator('#passport').screenshot({path:`${output}/passport-local-milestone.png`});
 for(const title of ['Find a direction','Try something small','Return with curiosity']){await page.getByRole('group',{name:'Preview Passport steps'}).getByRole('button',{name:new RegExp(title)}).click();await page.waitForTimeout(250);}
 await page.getByRole('contentinfo').scrollIntoViewIfNeeded();await page.waitForTimeout(800);await page.getByRole('link',{name:'Back to top',exact:true}).click();await page.waitForTimeout(1000);
 await page.getByRole('link',{name:'About',exact:true}).click();await page.waitForTimeout(700);await page.locator('#about').screenshot({path:`${output}/navigation-about.png`});
 const video=page.video();await ctx.close();await video.saveAs(`${output}/homepage-walkthrough.webm`);
 for(const mode of ['reduced-motion','webgl-unavailable']){
  const context=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:mode==='reduced-motion'?'reduce':'no-preference'});
  if(mode==='webgl-unavailable')await context.addInitScript(()=>{HTMLCanvasElement.prototype.getContext=new Proxy(HTMLCanvasElement.prototype.getContext,{apply(target,receiver,args){return String(args[0]).startsWith('webgl')?null:Reflect.apply(target,receiver,args);}});});
  const p=await context.newPage();watch(p);await p.goto('http://127.0.0.1:3000');await visitAll(p);await p.evaluate(()=>scrollTo(0,0));await settle(p);await expect(p.locator('canvas')).toHaveCount(0);await p.screenshot({path:`${output}/homepage-${mode}.png`,fullPage:true});await context.close();
 }
 const mobile=await browser.newPage({viewport:{width:390,height:844}});watch(mobile);await mobile.goto('http://127.0.0.1:3000');await mobile.getByRole('button',{name:'Open navigation'}).click();await mobile.waitForTimeout(250);await mobile.screenshot({path:`${output}/mobile-navigation.png`});await mobile.close();
 expect(errors).toEqual([]);await fs.writeFile(`${output}/visual-review.json`,JSON.stringify({layout,errors,warnings:[...new Set(warnings)]},null,2));console.log(JSON.stringify({layout,errors,warnings:[...new Set(warnings)]}));
}finally{await browser.close();}
