import fs from 'node:fs/promises';
import { chromium, expect } from '@playwright/test';
const output='tmp/phase-4a1/after';
await fs.mkdir(output,{recursive:true});
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']});
const errors=[],warnings=[],layout=[];
const watch=page=>{
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text());if(m.type()==='warning')warnings.push(m.text());});
};
async function settled(page,live){
 await page.evaluate(()=>document.fonts.ready);
 if(live)await expect(page.locator('.weave-stage')).toHaveAttribute('data-scene-state','interactive',{timeout:30000});
 await page.mouse.move(0,0);await page.waitForTimeout(1500);
}
try{
 for(const width of [320,375,390,768,1024,1440,1920]){
  const context=await browser.newContext({viewport:{width,height:width===1920?1080:900},isMobile:width<768,hasTouch:width<768});
  const page=await context.newPage();watch(page);await page.goto('http://127.0.0.1:3000');await settled(page,width>=1100);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  layout.push(await page.evaluate(()=>({width:innerWidth,goalBottom:document.querySelector('.goal-options').getBoundingClientRect().bottom,heading:document.querySelector('h1').getBoundingClientRect().toJSON(),state:document.querySelector('.weave-stage').dataset.sceneState,canvas:!!document.querySelector('canvas'),skipTop:document.querySelector('.skip-link').getBoundingClientRect().top})));
  await page.screenshot({path:`${output}/hero-${width}.png`,fullPage:true});
  await context.close();
 }
 const context=await browser.newContext({viewport:{width:1440,height:900},recordVideo:{dir:output,size:{width:1440,height:900}}});
 const page=await context.newPage();watch(page);await page.goto('http://127.0.0.1:3000');await settled(page,true);
 const perspectives=[];
 for(const [id,title] of [['confidence','Build confidence'],['connections','Find connections'],['ideas','Bring ideas to life']]){
  await page.locator('#goals').getByText(title,{exact:true}).click();await settled(page,true);
  perspectives.push({id,orientation:await page.locator('canvas').getAttribute('data-orientation')});
  await page.screenshot({path:`${output}/webgl-${id}.png`,fullPage:true});
  await page.mouse.move(1100,220,{steps:15});await page.waitForTimeout(350);await page.mouse.move(850,490,{steps:15});await page.waitForTimeout(400);
 }
 const video=page.video();await context.close();await video.saveAs(`${output}/interaction.webm`);
 for(const mode of ['reduced-motion','webgl-unavailable']){
  const ctx=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:mode==='reduced-motion'?'reduce':'no-preference'});
  if(mode==='webgl-unavailable')await ctx.addInitScript(()=>{HTMLCanvasElement.prototype.getContext=new Proxy(HTMLCanvasElement.prototype.getContext,{apply(target,receiver,args){return String(args[0]).startsWith('webgl')?null:Reflect.apply(target,receiver,args);}});});
  const p=await ctx.newPage();watch(p);await p.goto('http://127.0.0.1:3000');await settled(p,false);await expect(p.locator('canvas')).toHaveCount(0);
  for(const [id,title] of [['confidence','Build confidence'],['connections','Find connections'],['ideas','Bring ideas to life']]){await p.locator('#goals').getByText(title,{exact:true}).click();await p.screenshot({path:`${output}/${mode}-${id}.png`,fullPage:true});}
  await ctx.close();
 }
 const mobile=await browser.newPage({viewport:{width:390,height:844}});watch(mobile);await mobile.goto('http://127.0.0.1:3000');await mobile.getByRole('button',{name:'Open navigation'}).click();await mobile.waitForTimeout(250);await mobile.screenshot({path:`${output}/mobile-navigation.png`});await mobile.close();
 expect(errors).toEqual([]);await fs.writeFile(`${output}/review.json`,JSON.stringify({layout,perspectives,errors,warnings:[...new Set(warnings)]},null,2));console.log(JSON.stringify({layout,perspectives,errors,warnings:[...new Set(warnings)]}));
}finally{await browser.close();}
