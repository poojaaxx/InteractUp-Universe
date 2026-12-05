import { test, expect } from "@playwright/test";
test("account access and prototype forms disclose missing configuration without blocking public discovery",async({page})=>{
 for(const route of ["sign-in","sign-up","forgot-password","reset-password"]){await page.goto(`/${route}`);await expect(page.locator(".account-notice")).toContainText("not connected");const ratio=await page.locator(".account-notice").evaluate(element=>{const style=getComputedStyle(element);const lum=(color:string)=>{const rgb=color.match(/[\d.]+/g)!.slice(0,3).map(Number).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;};const a=lum(style.color),b=lum(style.backgroundColor);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05);});expect(ratio).toBeGreaterThanOrEqual(4.5);await expect(page.locator(".account-primary")).toBeDisabled();await expect(page.getByRole("link",{name:"Continue with local Passport"})).toHaveAttribute("href","/passport");}
 for(const kind of ["participation","institution","company"]){await page.goto(`/participate?kind=${kind}&initiative=fluency`);await expect(page.locator(".account-notice")).toContainText("not sent to InteractUp");await expect(page.getByRole("button",{name:"Store prototype request",exact:true})).toBeDisabled();await expect(page.locator(".request-form")).toContainText("backend is not configured");}
 await page.goto("/account");await expect(page.locator("main")).toContainText("No live account is loaded");await page.goto("/passport");await expect(page.getByRole("complementary",{name:"Storage mode"})).toContainText("GUEST / LOCAL MODE");
});
test("private endpoints fail closed and reject cross-origin mutations without exposing raw errors",async({request,baseURL})=>{
 const read=await request.get("/api/account/state");expect(read.status()).toBe(503);expect(read.headers()["cache-control"]).toContain("no-store");expect(await read.text()).not.toMatch(/stack|supabaseKey|password/i);
 for(const route of ["state","import","requests","profile","data","sign-out"]){const method=route==="state"||route==="profile"?"put":route==="data"?"delete":"post";const blocked=await request.fetch(`/api/account/${route}`,{method:method.toUpperCase(),headers:{Origin:"https://external.invalid"},data:{user_id:"another-owner"}});expect(blocked.status(),route).toBe(403);const unavailable=await request.fetch(`/api/account/${route}`,{method:method.toUpperCase(),headers:{Origin:baseURL!},data:{}});expect(unavailable.status(),route).toBe(503);}
});
test("invalid authentication links never redirect externally or expose supplied tokens",async({page})=>{
 for(const route of ["callback?code=synthetic-invalid&next=https://external.invalid","confirm?token_hash=synthetic-invalid&type=recovery"]){await page.goto(`/auth/${route}`);await expect(page).toHaveURL(/\/sign-in\?link=expired$/);await expect(page.locator("body")).not.toContainText("synthetic-invalid");}
});
test("new account forms fit all widths with reduced motion, labels and keyboard access",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});
 for(const width of [320,375,390,768,1024,1440,1920])for(const route of ["sign-in","sign-up","forgot-password","reset-password","account","participate?kind=institution","participate?kind=company","participate?kind=participation","privacy"]){await page.setViewportSize({width,height:900});await page.goto(`/${route}`);await page.evaluate(()=>document.fonts.ready);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${route} at ${width}`).toBe(true);await expect(page.locator("canvas")).toHaveCount(0);}
 await page.goto("/sign-up");await page.getByLabel("Email address",{exact:true}).focus();await expect(page.getByLabel("Email address",{exact:true})).toBeFocused();await page.keyboard.press("Tab");await expect(page.getByLabel("Password",{exact:true})).toBeFocused();await expect(page.locator('input[name=password]')).toHaveAttribute("autocomplete","new-password");
});
test("prototype entrances preserve official paths and auth navigation is available on mobile",async({page})=>{
 await page.goto("/constellation?initiative=fluency");await expect(page.getByRole("link",{name:"Express interest in this prototype"})).toHaveAttribute("href","/participate?kind=participation&initiative=fluency");
 await page.goto("/for/institutions");await page.getByRole("link",{name:/Prepare a prototype institutional enquiry/}).click();await expect(page).toHaveURL(/\/participate\?kind=institution/);
 await page.setViewportSize({width:390,height:844});await page.getByRole("button",{name:"Open navigation"}).click();await page.getByRole("dialog").getByRole("link",{name:"Sign in",exact:true}).click();await expect(page).toHaveURL(/\/sign-in/);await expect(page.getByRole("dialog")).not.toBeVisible();
});
test("new public account pages emit no browser errors or external service requests in local mode",async({page})=>{
 const errors:string[]=[],external:string[]=[];page.on("pageerror",e=>errors.push(e.message));page.on("request",r=>{if(!r.url().startsWith("http://127.0.0.1:"))external.push(r.url());});
 for(const route of ["sign-in","sign-up","account","participate?kind=company","privacy","passport","navigator"]){await page.goto(`/${route}`);await page.waitForTimeout(100);}expect(errors).toEqual([]);expect(external).toEqual([]);
});
