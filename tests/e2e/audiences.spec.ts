import { test, expect } from "@playwright/test";
const routes = ["students","professionals","institutions","companies","communities","founders"];
const ids = ["students","professionals","institutions","companies","participants","founders"];

test("all six audience guides have distinct interactions, metadata and honest sources",async({page})=>{
 for(const [index,slug] of routes.entries()) {
  await page.goto(`/for/${slug}`);
  await expect(page.locator('.audience-experience')).toHaveAttribute('data-interactive','true');
  await expect(page.locator('.audience-experience')).toHaveAttribute('data-audience',ids[index]);
  await expect(page).toHaveTitle(/InteractUp Universe/);
  await expect(page.locator('h1')).toHaveCount(1);
  const controls=page.locator('.journey-choices button');await controls.last().click();
  await expect(controls.last()).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('#audience-stage-detail [role=status]')).not.toBeEmpty();
  await expect(page.locator('.audience-guide-footer>a').first()).toHaveAttribute('href',/^https:\/\/www.interactup.in\//);
  await expect(page.locator('canvas')).toHaveCount(0);
 }
});
test("route context preserves conflicting saved intent until explicitly applied",async({page})=>{
 await page.goto('/for/students?goal=ideas&audience=founders&filter=confidence&initiative=launchpad');
 await expect(page.locator('.audience-context summary')).toContainText('Saved choice: Aspiring entrepreneurs');
 await page.locator('.audience-context summary').click();
 await expect(page.getByLabel('Saved audience')).toHaveValue('founders');
 await expect(page.locator('.audience-recommendations')).toContainText('Fluency chapters');
 await page.getByRole('button',{name:'Use this page audience',exact:true}).click();
 await expect(page.getByLabel('Saved audience')).toHaveValue('students');
 await expect(page).toHaveURL(/filter=confidence/);
 await expect(page).toHaveURL(/initiative=launchpad/);
 await page.goBack();await expect(page.getByLabel('Saved audience')).toHaveValue('founders');
 await page.goForward();await expect(page.getByLabel('Saved audience')).toHaveValue('students');
});
test("homepage audience panel has a context-preserving dedicated entrance",async({page})=>{
 await page.goto('/?goal=ideas&audience=students&filter=confidence&initiative=launchpad');
 await page.getByRole('link',{name:'Open the full students guide',exact:true}).click();
 await expect(page).toHaveURL(/\/for\/students\?.*goal=ideas/);
 await page.getByRole('link',{name:/Open Fluency chapters in Constellation/}).click();
 await expect(page).toHaveURL(/\/constellation\?.*audience=students.*filter=confidence.*initiative=fluency/);
 await expect(page.locator('#detail-title')).toHaveText('Fluency chapters');
});
test("desktop and mobile guides are directly reachable with active route cues",async({page})=>{
 await page.setViewportSize({width:1440,height:900});await page.goto('/');
 await page.locator('.audience-disclosure summary').click();
 await page.locator('.audience-popover').getByRole('link',{name:'Open young professionals guide',exact:true}).click();
 await expect(page).toHaveURL(/\/for\/professionals/);
 await page.locator('.audience-disclosure summary').click();
 await expect(page.locator('.audience-popover').getByRole('link',{name:'Open young professionals guide',exact:true})).toHaveAttribute('aria-current','page');
 await page.setViewportSize({width:390,height:844});
 await page.getByRole('button',{name:'Open navigation'}).click();
 await page.getByRole('link',{name:'Open colleges & institutions guide',exact:true}).click();
 await expect(page.locator('.audience-experience')).toHaveAttribute('data-audience','institutions');
 await expect(page.getByRole('dialog')).not.toBeVisible();
});
test("planner and interests update direction with explained deterministic recommendations",async({page})=>{
 for(const slug of ['professionals','communities']) {
  await page.goto(`/for/${slug}?audience=students&filter=all`);
  await page.locator('.journey-choices button').nth(2).click();
  await expect(page.getByRole('group',{name:'Development direction'}).getByRole('button',{name:'Ideas',exact:true})).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('.audience-recommendations')).toContainText('Shares your ideas direction');
  await page.reload();await expect(page.locator('.journey-choices button').nth(2)).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('.audience-context summary')).toContainText('Saved choice: Students');
 }
});
test("all six audiences and three goals preserve explicit filters",async({page})=>{
 for(const slug of routes) for(const goal of ['confidence','connections','ideas']) {
  await page.goto(`/for/${slug}?goal=${goal}&filter=connections&type=exchange`);
  if(slug!=='companies')await expect(page.getByRole('group',{name:'Development direction'}).getByRole('button',{name:goal==='connections'?'Connection':goal==='ideas'?'Ideas':'Confidence',exact:true})).toHaveAttribute('aria-pressed','true');
  expect(new URL(page.url()).searchParams.get('filter')).toBe('connections');
 }
});
test("empty filters recover explicitly and malformed query or route cannot fabricate content",async({page})=>{
 await page.goto('/for/students?goal=ideas&filter=ideas&q=no-matching-programme&audience=founders&type=enterprise');
 await expect(page.locator('.audience-no-results')).toBeVisible();
 await page.getByRole('button',{name:'Broaden search and filters',exact:true}).click();
 await expect(page.locator('.audience-recommendations li')).toHaveCount(4);
 await expect(page.locator('.audience-context summary')).toContainText('Aspiring entrepreneurs');
 await page.goto('/for/students?goal=invalid&filter=oops&audience=admin&step=999');
 await expect(page.locator('.journey-choices button').first()).toHaveAttribute('aria-pressed','true');
 await expect(page.locator('.audience-context summary')).toContainText('Everyone');
 await page.goto('/for/not-a-real-audience');await expect(page.getByRole('heading',{name:/404/})).toBeVisible();
});
test("institution cycle and company pathway give real information without invented delivery",async({page})=>{
 await page.goto('/for/institutions');await page.getByRole('button',{name:/Facilitated debrief/}).click();
 await expect(page.locator('#audience-stage-detail')).toContainText('decisions and team dynamics');
 await expect(page.locator('#audience-stage-detail a')).toHaveAttribute('href','https://www.interactup.in/immersion.html');
 await page.goto('/for/companies');await page.getByRole('button',{name:/Entrepreneurship support/}).click();
 await expect(page.locator('#audience-stage-detail')).toContainText('No sponsorship');
 await expect(page.locator('#audience-stage-detail a')).toHaveAttribute('href','https://wa.me/918383848516');
 await expect(page.locator('.audience-company-brief')).toContainText('No company-specific programme is verified');
 await expect(page.locator('form')).toHaveCount(0);
});
test("founder reflection is page memory only and roadmap supports keyboard history",async({page})=>{
 await page.goto('/for/founders');const note=page.getByLabel('A question to think about',{exact:false});
 await note.fill('Private local draft test');
 await page.getByRole('button',{name:/Seek perspective/}).focus();await page.keyboard.press('Enter');
 await expect(page.getByRole('button',{name:/Seek perspective/})).toBeFocused();
 await expect(page.locator('#audience-stage-detail')).toContainText('early feedback');
 expect(page.url()).not.toContain('Private');
 expect(await page.evaluate(()=>JSON.stringify(localStorage))).not.toContain('Private local draft test');
 await page.goBack();await expect(page.locator('.journey-choices button').first()).toHaveAttribute('aria-pressed','true');
 await expect(note).toHaveValue('Private local draft test');await page.reload();await expect(note).toHaveValue('');
 await note.fill('temporary');await page.getByRole('button',{name:'Clear reflection',exact:true}).click();await expect(note).toHaveValue('');
});
test("student practice reuses the existing timer and local milestone without click achievements",async({page})=>{
 await page.goto('/for/students?goal=confidence&audience=students&initiative=fluency');
 await page.locator('.journey-choices button').nth(1).click();
 await page.getByRole('link',{name:'Try the existing speaking practice',exact:true}).click();
 await expect(page.locator('#practice')).toBeFocused();
 await expect(page.locator('.local-milestone')).not.toHaveClass(/is-complete/);
 await page.clock.install();
 await page.getByRole('button',{name:'Start 30 seconds',exact:true}).click();await page.clock.fastForward(31000);
 await expect(page.locator('.practice-controls')).toHaveAttribute('data-timer-state','complete');
 await page.goto('/for/students?goal=confidence&audience=students');
 await expect(page.locator('.audience-next')).toContainText('actual timer completion');
 await page.getByRole('link',{name:'Return to your local demo milestone',exact:true}).click();
 await expect(page.locator('#passport')).toBeFocused();await expect(page.locator('.local-milestone')).toHaveClass(/is-complete/);
});
test("all audience pages fit seven widths and retain reduced-motion keyboard tasks",async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const width of [320,375,390,768,1024,1440,1920])for(const slug of routes) {
  await page.setViewportSize({width,height:900});await page.goto(`/for/${slug}`);await page.evaluate(()=>document.fonts.ready);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${slug} at ${width}`).toBe(true);
 }
 await page.locator('.journey-choices button').last().focus();await page.keyboard.press('Enter');
 await expect(page.locator('#audience-stage-detail .transition-panel')).toHaveCSS('transform','none');
});
test("audience discovery emits no browser errors or external service requests",async({page})=>{
 const errors:string[]=[],external:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:'))external.push(r.url())});
 for(const slug of routes){await page.goto(`/for/${slug}`);await page.locator('.journey-choices button').last().click();}
 expect(errors).toEqual([]);expect(external).toEqual([]);
});
