import {chromium,expect} from '@playwright/test';
import fs from 'node:fs/promises';
const base=process.env.REVIEW_URL||'http://127.0.0.1:3000',output=process.env.REVIEW_OUTPUT||'tmp/phase-6/review';
if(!['127.0.0.1','localhost'].includes(new URL(base).hostname))throw new Error('Local preview required');
await fs.mkdir(output,{recursive:true});const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']});const errors=[],layout=[];
const routes=['students','professionals','institutions','companies','communities','founders'];
function watch(p){p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});}
async function ready(p){await expect(p.locator('.audience-experience')).toHaveAttribute('data-interactive','true');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(250);}
try{
 for(const width of [320,375,390,768,1024,1440,1920]){
  const ctx=await browser.newContext({viewport:{width,height:900},reducedMotion:width<768?'reduce':'no-preference'}),p=await ctx.newPage();watch(p);
  for(const slug of routes){await p.goto(`${base}/for/${slug}`);await ready(p);await p.screenshot({path:`${output}/${slug}-${width}.png`,fullPage:true});layout.push(await p.evaluate(s=>({route:s,width:innerWidth,documentWidth:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,canvas:document.querySelectorAll('canvas').length}),slug));expect(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
   if(width===1440||width===390){await p.locator('.journey-choices button').last().click();await p.locator('#audience-journey').screenshot({path:`${output}/${slug}-interaction-${width}.png`});}
  }await ctx.close();console.log(`Captured six guides at ${width}`);
 }
 const ctx=await browser.newContext({viewport:{width:1440,height:900}}),p=await ctx.newPage();watch(p);
 await p.goto(`${base}/for/students?goal=ideas&audience=founders&filter=confidence&initiative=launchpad`);await ready(p);await p.locator('.audience-context summary').click();await p.locator('.audience-context').screenshot({path:`${output}/conflicting-context.png`});
 await p.locator('.audience-disclosure summary').click();await p.locator('.audience-popover').screenshot({path:`${output}/desktop-navigation.png`});
 await p.goto(`${base}/for/institutions?q=no-match`);await ready(p);await p.locator('.audience-recommendations').screenshot({path:`${output}/empty-state.png`});await ctx.close();
 const reduce=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'}),rp=await reduce.newPage();watch(rp);await rp.goto(`${base}/for/founders`);await ready(rp);await rp.locator('.journey-choices button').nth(2).click();await rp.screenshot({path:`${output}/reduced-motion.png`,fullPage:true});await rp.getByRole('button',{name:'Open navigation'}).click();await rp.screenshot({path:`${output}/mobile-navigation.png`});await reduce.close();
 const record=await browser.newContext({viewport:{width:1440,height:900},recordVideo:{dir:output,size:{width:1440,height:900}}}),w=await record.newPage();watch(w);
 await w.goto(`${base}/?goal=confidence&audience=students&filter=all&initiative=fluency`);await w.getByRole('link',{name:'Open the full students guide',exact:true}).click();await ready(w);await w.locator('.journey-choices button').nth(1).click();await w.locator('#audience-journey').scrollIntoViewIfNeeded();await w.waitForTimeout(700);await w.getByRole('link',{name:'Try the existing speaking practice',exact:true}).click();await expect(w.locator('#practice')).toBeFocused();await w.getByRole('button',{name:'Start 30 seconds',exact:true}).click();await w.waitForTimeout(30500);await w.getByRole('button',{name:'See the local demo milestone',exact:true}).click();await w.locator('#passport').screenshot({path:`${output}/student-local-milestone.png`});
 await w.goto(`${base}/for/students?goal=confidence&audience=students&filter=all`);await ready(w);await w.getByRole('link',{name:'Open Fluency chapters in Constellation',exact:true}).click();await expect(w.locator('#detail-title')).toHaveText('Fluency chapters');await w.screenshot({path:`${output}/audience-constellation-handoff.png`,fullPage:true});
 for(const [slug,index]of [['institutions',1],['companies',3],['professionals',2],['communities',1],['founders',2]]){await w.goto(`${base}/for/${slug}`);await ready(w);await w.locator('.journey-choices button').nth(index).click();await w.locator('#audience-journey').scrollIntoViewIfNeeded();await w.waitForTimeout(850);}
 const video=w.video();await record.close();await video.saveAs(`${output}/audience-journeys.webm`);
 await fs.writeFile(`${output}/visual-review.json`,JSON.stringify({layout,errors},null,2));expect(errors).toEqual([]);console.log(JSON.stringify({captures:layout.length,errors}));
}finally{await browser.close();}
