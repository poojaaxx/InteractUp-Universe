import {test,expect,type Page} from '@playwright/test';
const key='interactup.growth.v1';
async function growth(page:Page){return page.evaluate(k=>JSON.parse(localStorage.getItem(k)||'{"events":[],"saved":[],"reflections":[],"plan":null}'),key);}
async function generate(page:Page){await page.getByRole('button',{name:'Generate my journey',exact:true}).click();await expect(page.locator('#generated-journey-title')).toBeFocused();}
async function reflect(page:Page,text='A useful next question'){
 if(!await page.locator('#reflection-editor').isVisible())await page.locator('#reflections>summary').click();
 await page.getByLabel('What did you learn, find challenging, or want to try next?',{exact:true}).fill(text);
 await page.getByRole('checkbox',{name:/I understand this text/}).check();
 await page.getByRole('button',{name:'Save reflection locally',exact:true}).click();
}
async function finishPractice(page:Page){await page.clock.install();await page.goto('/?goal=confidence&audience=students&filter=all&initiative=fluency#practice');await page.getByRole('button',{name:'Start 30 seconds',exact:true}).click();await page.clock.fastForward(30100);await expect(page.locator('.practice-controls')).toHaveAttribute('data-timer-state','complete');}

test('Passport and Navigator routes have metadata and genuine empty states',async({page})=>{
 await page.goto('/passport');await expect(page).toHaveTitle('Growth Passport — InteractUp Universe');
 await expect(page.getByRole('region',{name:'New Passport'})).toBeVisible();
 await expect(page.locator('.growth-timeline')).toContainText('No activity history');
 await expect(page.locator('[data-milestone][data-complete=true]')).toHaveCount(0);
 await page.reload();expect((await growth(page)).events).toEqual([]);
 await page.goto('/navigator');await expect(page).toHaveTitle('Growth Navigator — InteractUp Universe');await expect(page.locator('.navigator-draft')).toHaveCount(0);expect((await growth(page)).events).toEqual([]);
});
test('explicit direction choices create dated deduplicated events without clearing history',async({page})=>{
 await page.goto('/navigator');const goals=page.getByRole('group',{name:'Navigator development goal'});
 await goals.getByRole('button',{name:'Confidence',exact:true}).click();await goals.getByRole('button',{name:'Confidence',exact:true}).click();
 expect((await growth(page)).events.filter((e:{kind:string})=>e.kind==='direction')).toHaveLength(1);
 await goals.getByRole('button',{name:'Ideas',exact:true}).click();await page.goto('/passport');await expect(page.locator('[data-milestone=direction]')).toHaveAttribute('data-complete','true');
 expect((await growth(page)).events).toHaveLength(2);expect((await growth(page)).events.every((e:{at:string})=>Number.isFinite(Date.parse(e.at)))).toBe(true);
});
test('earlier timer marker migrates once without inventing a completion date',async({page})=>{
 await page.addInitScript(()=>{if(!localStorage.getItem('interactup.growth.v1')){localStorage.setItem('interactup.practice-demo.v1','timer-complete');localStorage.setItem('interactup.practice-context.v1',JSON.stringify({goal:'ideas',audience:'founders',initiative:'launchpad',prompt:'what-if'}));}});
 await page.goto('/passport');await expect(page.locator('[data-milestone=voice]')).toHaveAttribute('data-complete','true');await expect(page.locator('[data-milestone=voice]')).toContainText('date not recorded');
 await page.reload();const data=await growth(page);expect(data.events.filter((e:{kind:string})=>e.kind==='legacy-practice')).toHaveLength(1);expect(data.events[0].at).toBeNull();
 await page.goto('/');await expect(page.locator('.local-milestone')).toHaveClass(/is-complete/);
});
test('partial reset and abandoned timers never earn practice events',async({page})=>{
 await page.clock.install();await page.goto('/#practice');await page.getByRole('button',{name:'Start 30 seconds',exact:true}).click();await page.clock.fastForward(5000);await page.getByRole('button',{name:'Reset timer',exact:true}).click();await page.clock.fastForward(40000);
 expect((await growth(page)).events.filter((e:{kind:string})=>e.kind==='practice')).toHaveLength(0);
 await page.getByRole('button',{name:'Start 30 seconds',exact:true}).click();await page.clock.fastForward(5000);await page.goto('/passport');await expect(page.locator('[data-milestone=voice]')).toHaveAttribute('data-complete','false');
});
test('repeat completed sessions add history while First Voice stays one milestone',async({page})=>{
 await finishPractice(page);await page.getByRole('button',{name:'Practise again',exact:true}).click();await page.clock.fastForward(30100);
 await page.goto('/passport');await expect(page.locator('[data-milestone=voice]')).toHaveCount(1);await expect(page.locator('[data-milestone=voice]')).toHaveAttribute('data-complete','true');
 const events=(await growth(page)).events.filter((e:{kind:string})=>e.kind==='practice');expect(events).toHaveLength(2);expect(new Set(events.map((e:{id:string})=>e.id)).size).toBe(2);expect((await growth(page)).events.filter((e:{kind:string})=>e.kind==='legacy-practice')).toHaveLength(0);
});
test('saving and removing an initiative stays synchronized across discovery and Passport',async({page})=>{
 await page.goto('/constellation?initiative=launchpad');await page.locator('#initiative-detail').getByRole('button',{name:'Save opportunity',exact:true}).click();await expect(page.locator('#initiative-detail').getByRole('button',{name:'Saved locally',exact:true})).toHaveAttribute('aria-pressed','true');
 await page.goto('/passport');await expect(page.locator('.growth-saved li')).toContainText('Startup Launchpad');await page.reload();await expect(page.locator('.growth-saved li')).toHaveCount(1);
 await page.getByRole('button',{name:/Remove saved opportunity Startup Launchpad/}).click();await page.goto('/for/founders?goal=ideas');await expect(page.locator('.audience-recommendations li').filter({has:page.getByRole('heading',{name:'Startup Launchpad',exact:true})}).getByRole('button',{name:'Save opportunity',exact:true})).toHaveAttribute('aria-pressed','false');
});
test('initiative visits earn nothing and review self-reports can be reversed',async({page})=>{
 await page.goto('/constellation?initiative=fluency');expect((await growth(page)).events).toEqual([]);
 await page.getByRole('button',{name:'Mark information reviewed',exact:true}).click();await page.goto('/passport');await expect(page.locator('[data-milestone=discovery]')).toHaveAttribute('data-complete','true');
 await page.goto('/constellation?initiative=fluency');await page.getByRole('button',{name:'Information reviewed - undo',exact:true}).click();await page.goto('/passport');await expect(page.locator('[data-milestone=discovery]')).toHaveAttribute('data-complete','false');
});
test('reflection save requires informed action and supports edit delete and private URLs',async({page})=>{
 const privateText='Local reflection with a private test phrase';await page.goto('/passport?goal=ideas');const editor=page.locator('#reflections');await page.locator('#reflections>summary').click();
 await page.getByLabel('What did you learn, find challenging, or want to try next?',{exact:true}).fill(privateText);await expect(page.getByRole('button',{name:'Save reflection locally',exact:true})).toBeDisabled();expect((await growth(page)).reflections).toEqual([]);
 await page.getByRole('checkbox',{name:/I understand this text/}).check();await page.getByRole('button',{name:'Save reflection locally',exact:true}).click();await expect(editor.locator('.reflection-text')).toHaveText(privateText);expect(page.url()).not.toContain('private');
 await page.reload();await page.locator('#reflections>summary').click();await editor.getByRole('button',{name:/Edit reflection/}).click();await expect(page.getByLabel('Edit your reflection',{exact:true})).toBeFocused();await page.getByLabel('Edit your reflection',{exact:true}).fill('Edited local thought');await page.getByRole('checkbox',{name:/I understand this text/}).check();await page.getByRole('button',{name:'Save reflection changes',exact:true}).click();expect((await growth(page)).events.filter((e:{kind:string})=>e.kind==='reflection')).toHaveLength(1);
 await editor.getByRole('button',{name:/Delete reflection/}).click();await expect(editor.locator('.reflection-notes li')).toHaveCount(0);await expect(page.locator('[data-milestone=reflection]')).toHaveAttribute('data-complete','false');expect(JSON.stringify(await growth(page))).not.toContain(privateText);
});
test('progress reset requires confirmation cancellation preserves data and preferences stay',async({page})=>{
 await page.goto('/passport?goal=ideas&audience=founders');await reflect(page);const before=await growth(page);
 await page.getByRole('button',{name:'Clear local development data',exact:true}).click();await page.getByRole('button',{name:'Keep my data',exact:true}).click();expect(await growth(page)).toEqual(before);await expect(page.getByRole('button',{name:'Clear local development data',exact:true})).toBeFocused();
 await page.getByRole('button',{name:'Clear local development data',exact:true}).click();await page.getByRole('button',{name:'Yes, clear local development data',exact:true}).click();expect((await growth(page)).reflections).toEqual([]);expect((await growth(page)).events).toEqual([]);expect((await growth(page)).plan).toBeNull();await expect(page.locator('.growth-current-context')).toContainText('Ideas');await expect(page.locator('.growth-current-context')).toContainText('Aspiring entrepreneurs');
});
test('malformed storage and unknown catalogue IDs are handled without fictional progress',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('interactup.growth.v1','broken JSON'));
 await page.goto('/passport');await expect(page.locator('.growth-warning')).toBeVisible();await expect(page.locator('[data-milestone][data-complete=true]')).toHaveCount(0);
 await page.evaluate(()=>localStorage.setItem('interactup.growth.v1',JSON.stringify({version:1,events:[{id:'invalid',kind:'practice',at:'bad'}],saved:[{initiative:'invented',at:new Date().toISOString()}],reflections:[],plan:null})));
 await page.reload();await expect(page.locator('.growth-saved li')).toHaveCount(0);await expect(page.locator('.growth-timeline li')).toHaveCount(0);
});
test('unsupported version is not overwritten without a deliberate reset',async({page})=>{
 const future=JSON.stringify({version:99,sentinel:'preserve-existing-record'});await page.addInitScript(value=>localStorage.setItem('interactup.growth.v1',value),future);
 await page.goto('/navigator');await page.locator('.navigator-recommendations li').first().getByRole('button',{name:'Save opportunity',exact:true}).click();expect(await page.evaluate(k=>localStorage.getItem(k),key)).toBe(future);await expect(page.locator('.growth-warning')).toContainText('unsupported version');await generate(page);await page.getByRole('button',{name:'Save this journey locally',exact:true}).click();await expect(page.locator('.growth-action-status')).toContainText('not saved');expect(await page.evaluate(k=>localStorage.getItem(k),key)).toBe(future);
});
test('unavailable storage supports explicit actions for the current tab',async({page})=>{
 await page.addInitScript(()=>{Storage.prototype.setItem=()=>{throw new DOMException('blocked','SecurityError')};});await page.goto('/constellation?initiative=fluency');await page.locator('#initiative-detail').getByRole('button',{name:'Save opportunity',exact:true}).click();await page.locator('#initiative-detail').getByRole('link',{name:'Open your local Passport',exact:true}).click();await expect(page.locator('.growth-saved li')).toContainText('Fluency chapters');await expect(page.locator('.growth-warning')).toContainText('tab only');
});
test('saved state updates in another tab using storage events',async({page})=>{
 await page.goto('/passport');const second=await page.context().newPage();try{await second.goto('/constellation?initiative=nutrients');await second.locator('#initiative-detail').getByRole('button',{name:'Save opportunity',exact:true}).click();await expect(page.locator('.growth-saved li')).toContainText('Mind Nutrients');await page.locator('.growth-saved li').getByRole('button',{name:/Remove saved opportunity/}).click();await expect(second.locator('#initiative-detail').getByRole('button',{name:'Save opportunity',exact:true})).toHaveAttribute('aria-pressed','false');}finally{await second.close();}
});
test('all six audiences and three goals receive relevant plans or honest organization paths',async({page})=>{
 for(const audience of ['students','professionals','participants','founders','institutions','companies'])for(const goal of ['confidence','connections','ideas']){
  await page.goto(`/navigator?goal=${goal}&audience=${audience}&filter=all`);await generate(page);
  if(['companies','institutions'].includes(audience)){await expect(page.locator('.navigator-draft .growth-roadmap li')).toHaveCount(3);await expect(page.locator('.navigator-draft')).not.toContainText('30-second timer');await expect(page.locator('.navigator-organization')).toBeVisible();}
  else{await expect(page.locator('.navigator-draft .growth-roadmap li')).toHaveCount(4);await expect(page.locator('.navigator-recommendations li').first()).toContainText(`Shares your ${goal==='connections'?'connection':goal} direction`);}
 }
});
test('filters interests and explicit selection take precedence over recommendations',async({page})=>{
 await page.goto('/navigator?goal=confidence&audience=founders&filter=ideas&initiative=fluency&type=enterprise&q=MVP');await expect(page.locator('.navigator-recommendations li')).toHaveCount(1);await expect(page.locator('.navigator-selected')).toContainText('outside the matching results');await generate(page);await page.getByRole('button',{name:'Save this journey locally',exact:true}).click();expect((await growth(page)).plan.initiative).toBe('fluency');expect((await growth(page)).plan.context.filter).toBe('ideas');
 await page.locator('.navigator-options summary').click();await page.getByRole('checkbox',{name:'Connection',exact:true}).check();await expect(page.locator('.growth-no-match')).toBeVisible();
});
test('no-match invalid state and browser history remain predictable',async({page})=>{
 await page.goto('/navigator?goal=wrong&audience=admin&filter=invalid&type=wrong&initiative=evil');await expect(page.getByLabel('Navigator audience')).toHaveValue('all');await page.getByRole('group',{name:'Navigator development goal'}).getByRole('button',{name:'Ideas',exact:true}).click();await page.goBack();await expect(page.getByRole('group',{name:'Navigator development goal'}).getByRole('button',{name:'Confidence',exact:true})).toHaveAttribute('aria-pressed','true');await page.goForward();
 await page.goto('/navigator?q=no-existing-reference&filter=ideas');await expect(page.locator('.growth-no-match')).toBeVisible();await expect(page.getByRole('button',{name:'Generate my journey',exact:true})).toBeDisabled();await page.getByRole('button',{name:'Broaden filters and interests',exact:true}).click();await expect(page.locator('.navigator-recommendations li')).toHaveCount(5);
});
test('saved plan retains its original context until explicit replacement',async({page})=>{
 await page.goto('/navigator?goal=confidence&audience=students&filter=all');await generate(page);await page.getByRole('button',{name:'Save this journey locally',exact:true}).click();const first=(await growth(page)).plan.id;await expect(page.getByRole('button',{name:'Journey saved',exact:true})).toBeDisabled();await expect(page.locator('.navigator-draft .section-kicker').first()).toHaveText('SAVED IN THIS BROWSER');
 await page.getByRole('group',{name:'Navigator development goal'}).getByRole('button',{name:'Ideas',exact:true}).click();await page.goto('/passport?goal=ideas&audience=founders');await expect(page.locator('.growth-context-change')).toBeVisible();expect((await growth(page)).plan.context.goal).toBe('confidence');
 await page.goto('/navigator?goal=ideas&audience=founders');await generate(page);await page.getByRole('button',{name:'Replace my saved journey with this plan',exact:true}).click();expect((await growth(page)).plan.context.goal).toBe('ideas');expect((await growth(page)).plan.id).not.toBe(first);expect((await growth(page)).events.some((e:{kind:string})=>e.kind==='direction')).toBe(true);
});
test('a complete journey updates from actual review timer reflection and reversible self-report',async({page})=>{
 await page.goto('/navigator?goal=confidence&audience=students&initiative=fluency&filter=all');await generate(page);await page.getByRole('button',{name:'Save this journey locally',exact:true}).click();
 await page.goto('/constellation?initiative=fluency&goal=confidence&audience=students');await page.getByRole('button',{name:'Mark information reviewed',exact:true}).click();await finishPractice(page);await page.goto('/passport?goal=confidence&audience=students');await reflect(page);
 await expect(page.locator('#saved-journey .growth-roadmap-status')).toContainText('3 of 4');await page.locator('#saved-journey').getByRole('button',{name:'Mark done myself',exact:true}).click();await expect(page.locator('[data-milestone=chapter]')).toHaveAttribute('data-complete','true');await page.reload();await expect(page.locator('#saved-journey .growth-roadmap-status')).toContainText('4 of 4');
 await page.getByRole('button',{name:'Reverse my completion report',exact:true}).click();await expect(page.locator('[data-milestone=chapter]')).toHaveAttribute('data-complete','false');
});
test('new route navigation keyboard reduced motion and seven widths retain task parity',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const width of [320,375,390,768,1024,1440,1920])for(const route of ['passport','navigator']){await page.setViewportSize({width,height:900});await page.goto(`/${route}`);await page.evaluate(()=>document.fonts.ready);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${route} at ${width}`).toBe(true);await expect(page.locator('canvas')).toHaveCount(0);}
 await page.getByRole('button',{name:'Generate my journey',exact:true}).focus();await page.keyboard.press('Enter');await expect(page.locator('#generated-journey-title')).toBeFocused();await expect(page.locator('.navigator-draft .transition-panel')).toHaveCSS('transform','none');
 await page.setViewportSize({width:390,height:844});await page.getByRole('button',{name:'Open navigation'}).click();await page.getByRole('dialog').getByRole('link',{name:'Passport',exact:false}).click();await expect(page).toHaveURL(/\/passport/);await expect(page.getByRole('dialog')).not.toBeVisible();
});
test('growth actions emit no console errors external requests or private URL payloads',async({page})=>{
 const errors:string[]=[],requests:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});page.on('request',r=>requests.push(r.url()));
 await page.goto('/navigator?goal=ideas&audience=founders');await generate(page);await page.getByRole('button',{name:'Save this journey locally',exact:true}).click();await page.goto('/passport');await reflect(page,'Synthetic private reflection boundary test');await page.getByRole('link',{name:'Explore Constellation',exact:true}).click();
 expect(errors).toEqual([]);expect(requests.filter(url=>!url.startsWith('http://127.0.0.1:'))).toEqual([]);expect(requests.some(url=>url.includes('Synthetic')||url.includes('reflection boundary'))).toBe(false);expect(page.url()).not.toContain('Synthetic');
});

test('server controls wait for event hydration and retain changes under delayed scripts',async({page})=>{
 for(const routeName of ['constellation','navigator']){
  let release!:()=>void;const gate=new Promise<void>(resolve=>{release=resolve});
  await page.route(/\/_next\/static\/chunks\/.*\.js/,async route=>{await gate;await route.continue()});
  try{
   await page.goto(`/${routeName}?view=directory`,{waitUntil:'commit'});
   const field=page.getByLabel(routeName==='constellation'?'Constellation goal filter':'Navigator activity type');
   await expect(field).toBeVisible();await expect(field).toBeDisabled();release();await expect(field).toBeEnabled();
   await field.selectOption(routeName==='constellation'?'ideas':'enterprise');
   await page.reload();await expect(field).toHaveValue(routeName==='constellation'?'ideas':'enterprise');
  }finally{release();await page.unrouteAll({behavior:'wait'})}
 }
});
