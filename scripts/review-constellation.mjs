import fs from 'node:fs/promises';
import { chromium, expect } from '@playwright/test';
const base = process.env.REVIEW_URL || 'http://127.0.0.1:3000';
if (!['localhost','127.0.0.1'].includes(new URL(base).hostname)) throw new Error('Review helper only visits a local application.');
const output = process.env.REVIEW_OUTPUT || 'tmp/phase-5/review';
await fs.mkdir(output,{recursive:true});
const browser = await chromium.launch({args:['--enable-unsafe-swiftshader']});
const errors=[],warnings=[],layout=[];
function watch(page){page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());if(m.type()==='warning')warnings.push(m.text());});}
async function settle(page){await page.evaluate(()=>document.fonts.ready);await expect(page.locator('.constellation-shell')).toHaveAttribute('data-interactive','true');await page.waitForTimeout(500);}
try {
 for (const width of [320,375,390,768,1024,1440,1920]) {
  const context=await browser.newContext({viewport:{width,height:width===1920?1080:900},isMobile:width<768,hasTouch:width<768});
  const page=await context.newPage();watch(page);await page.goto(`${base}/constellation`);await settle(page);
  await page.screenshot({path:`${output}/constellation-${width}.png`,fullPage:true});
  layout.push(await page.evaluate(()=>({width:innerWidth,documentWidth:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,canvases:document.querySelectorAll('canvas').length})));
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`overflow ${width}`).toBe(true);
  await page.getByRole('button',{name:'Immersive',exact:true}).click();await page.locator('.woven-landscape').scrollIntoViewIfNeeded();await page.waitForTimeout(600);await page.locator('.woven-landscape').screenshot({path:`${output}/landscape-${width}.png`});
  await page.locator('#map-node-launchpad').click();await expect(page.locator('#detail-title')).toHaveText('Startup Launchpad');
  await page.locator('#initiative-detail').screenshot({path:`${output}/detail-${width}.png`});
  if(width===1440||width===390)await page.screenshot({path:`${output}/selected-${width}.png`,fullPage:true});
  await context.close();console.log(`Reviewed Constellation ${width}`);
 }
 const context=await browser.newContext({viewport:{width:1440,height:1000}}), page=await context.newPage();watch(page);
 for(const goal of ['confidence','connections','ideas']){await page.goto(`${base}/constellation?goal=${goal}&view=immersive`);await settle(page);await page.locator('.woven-landscape').screenshot({path:`${output}/goal-${goal}.png`});}
 for(const audience of ['students','professionals','institutions','companies','participants','founders']){await page.goto(`${base}/constellation?goal=ideas&audience=${audience}&view=immersive`);await settle(page);await page.screenshot({path:`${output}/audience-${audience}.png`,fullPage:true});}
 for(const [name,query]of [['search','q=MVP'],['combined','goal=ideas&audience=founders&filter=ideas&type=enterprise&initiative=launchpad'],['empty','q=not-a-real-programme'],['directory','view=directory&initiative=nutrients'],['outside-filters','audience=institutions&initiative=launchpad']]){await page.goto(`${base}/constellation?${query}`);await settle(page);await page.screenshot({path:`${output}/${name}.png`,fullPage:true});}
 await context.close();
 for(const mode of ['reduced-motion','webgl-unavailable']){const ctx=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:mode==='reduced-motion'?'reduce':'no-preference'}),p=await ctx.newPage();watch(p);if(mode==='webgl-unavailable')await p.addInitScript(()=>{HTMLCanvasElement.prototype.getContext=()=>null;});await p.goto(`${base}/constellation?view=immersive&initiative=fluency`);await settle(p);await p.screenshot({path:`${output}/${mode}.png`,fullPage:true});await ctx.close();}
 const record=await browser.newContext({viewport:{width:1440,height:900},recordVideo:{dir:output,size:{width:1440,height:900}}});const walk=await record.newPage();watch(walk);
 await walk.goto(`${base}/`);await walk.locator('label.goal-option').filter({has:walk.getByRole('radio',{name:'Bring ideas to life',exact:true})}).click();await walk.waitForTimeout(800);
 await walk.locator('#node-launchpad').click();await walk.locator('#ecosystem').screenshot({path:`${output}/homepage-entry.png`});await walk.getByRole('link',{name:'Open in Constellation',exact:true}).click();await settle(walk);await walk.locator('.woven-landscape').scrollIntoViewIfNeeded();await walk.waitForTimeout(900);
 await walk.getByRole('button',{name:'Focus related paths',exact:true}).click();await walk.waitForTimeout(250);await walk.locator('.woven-landscape').screenshot({path:`${output}/focused-relationships.png`});await walk.getByRole('button',{name:'Reset view',exact:true}).click();
 await walk.locator('#map-node-nutrients').click();await walk.waitForTimeout(700);await walk.locator('.constellation-related').getByRole('button',{name:/Startup Launchpad/}).click();await walk.waitForTimeout(700);
 await walk.getByLabel('Constellation audience filter').selectOption('founders');await walk.getByLabel('Constellation goal filter').selectOption('ideas');await walk.waitForTimeout(600);
 await walk.getByRole('button',{name:'Directory',exact:true}).click();await walk.waitForTimeout(800);await walk.getByRole('button',{name:'Immersive',exact:true}).click();
 await walk.locator('#initiative-detail').screenshot({path:`${output}/walkthrough-detail.png`});await walk.locator('.detail-action').getByRole('link').click();await expect(walk.getByLabel('Choose a prompt')).toHaveValue('what-if');
 await walk.getByRole('button',{name:'Start 30 seconds',exact:true}).click();await walk.waitForTimeout(30500);await expect(walk.locator('.practice-controls')).toHaveAttribute('data-timer-state','complete');await walk.getByRole('button',{name:'See the local demo milestone',exact:true}).click();await expect(walk.locator('#passport')).toBeFocused();await walk.locator('#passport').screenshot({path:`${output}/journey-local-milestone.png`});await walk.waitForTimeout(900);
 const video=walk.video();await record.close();await video.saveAs(`${output}/constellation-walkthrough.webm`);
 await fs.writeFile(`${output}/visual-review.json`,JSON.stringify({layout,errors,warnings},null,2));expect(errors).toEqual([]);console.log(JSON.stringify({layout,errors,warnings}));
} finally {await browser.close();}
