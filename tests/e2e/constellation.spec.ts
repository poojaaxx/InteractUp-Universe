import { expect, test, type Page } from "@playwright/test";

async function select(page: Page, id: string) {
  const map = page.locator(`#map-node-${id}`);
  if (await map.isVisible()) await map.click();
  else await page.locator(`#directory-node-${id}`).click();
}
test("dedicated route has metadata, source-linked directory and no invented availability", async ({ page }) => {
  await page.goto("/constellation");
  await expect(page).toHaveTitle("Community Constellation — InteractUp Universe");
  await expect(page.locator(".constellation-shell")).toHaveAttribute("data-interactive", "true");
  await expect(page.locator(".constellation-status")).toContainText("5 matching references");
  await select(page,"fluency");
  await expect(page.locator("#detail-title")).toHaveText("Fluency chapters");
  await expect(page.locator(".initiative-facts")).toContainText("Current availability unverified");
  await expect(page.locator(".detail-official")).toHaveAttribute("href", "https://www.interactup.in/#booth");
});
test("homepage ecosystem handoff preserves all existing explicit choices and selected path", async ({ page }) => {
  await page.goto("/?goal=ideas&audience=founders&filter=confidence");
  await page.locator("#node-launchpad").click();
  await page.getByRole("link", { name: "Open in Constellation", exact: true }).click();
  await expect(page).toHaveURL(/\/constellation\?.*initiative=launchpad/);
  await expect(page.locator("#detail-title")).toHaveText("Startup Launchpad");
  await expect(page.getByLabel("Constellation goal filter")).toHaveValue("confidence");
  await expect(page.getByLabel("Constellation audience filter")).toHaveValue("founders");
  await page.reload();
  await expect(page.locator("#detail-title")).toHaveText("Startup Launchpad");
  await expect(page.getByRole("group", { name: "Recommendation direction" }).getByRole("button", { name: /Ideas/ })).toHaveAttribute("aria-pressed", "true");
});
test("graph selection, related-path emphasis and reset are functional", async ({ page }) => {
  await page.goto("/constellation?view=immersive");
  await page.locator("#map-node-launchpad").focus(); await page.keyboard.press("Enter");
  await expect(page.locator("#map-node-launchpad")).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#detail-title")).toHaveText("Startup Launchpad");
  await page.getByRole("button", { name: "Focus related paths", exact: true }).click();
  await expect(page.locator(".woven-landscape")).toHaveAttribute("data-neighborhood", "true");
  await expect(page.locator("#map-node-connect")).toHaveAttribute("data-related", "false");
  await expect(page.locator('.woven-connection[data-from="launchpad"][data-to="connect"]')).toHaveCount(0);
  const contrast = await page.locator("#map-node-connect").evaluate(node => {
    const rgb = (value: string) => value.match(/[\d.]+/g)!.slice(0,3).map(Number);
    const style = getComputedStyle(node), opacity = Number(style.opacity);
    const stage = rgb(getComputedStyle(node.closest(".woven-landscape")!).backgroundColor);
    const blend = (color: number[]) => color.map((value,index) => value*opacity+stage[index]*(1-opacity));
    const luminance = (color: number[]) => color.map(value => value/255).map(value => value <= .04045 ? value/12.92 : ((value+.055)/1.055)**2.4).reduce((sum,value,index) => sum+value*[.2126,.7152,.0722][index],0);
    const background = luminance(blend(rgb(style.backgroundColor)));
    return [".constellation-node-type",".constellation-node-index"].map(selector => (luminance(blend(rgb(getComputedStyle(node.querySelector(selector)!).color)))+.05)/(background+.05));
  });
  for (const ratio of contrast) expect(ratio).toBeGreaterThanOrEqual(4.5);
  await page.getByRole("button", { name: "Reset view", exact: true }).click();
  await expect(page.locator(".woven-landscape")).toHaveAttribute("data-neighborhood", "false");
  await expect(page.locator("#detail-title")).toHaveText("Startup Launchpad");
});
test("search matches names and keywords, survives reload and supports clearing", async ({ page }) => {
  await page.goto("/constellation?view=directory");
  const search = page.getByRole("searchbox", { name: "Search initiatives" });
  await search.fill("Fluency");
  await expect(page.locator(".constellation-status")).toContainText("1 matching reference");
  await expect(page.locator(".constellation-directory li")).toHaveCount(1);
  await search.fill("MVP");
  await expect(page.locator(".constellation-directory")).toContainText("Startup Launchpad");
  await page.reload();
  await expect(search).toHaveValue("MVP");
  await expect(page.locator(".constellation-directory li")).toHaveCount(1);
  await page.getByRole("button", { name: /Clear search/ }).click();
  await expect(search).toBeFocused();
  await expect(page.locator(".constellation-directory li")).toHaveCount(5);
});
test("combined goal, audience and type filters persist without overwriting recommendation direction", async ({ page }) => {
  await page.goto("/constellation?goal=confidence&view=directory");
  await page.getByLabel("Constellation goal filter").selectOption("ideas");
  await page.getByLabel("Constellation audience filter").selectOption("founders");
  await page.getByLabel("Constellation programme type").selectOption("enterprise");
  await expect(page.locator(".constellation-directory li")).toHaveCount(1);
  await expect(page.locator(".constellation-directory")).toContainText("Startup Launchpad");
  await page.reload();
  await expect(page.getByLabel("Constellation goal filter")).toHaveValue("ideas");
  await expect(page.getByLabel("Constellation programme type")).toHaveValue("enterprise");
  await expect(page.getByRole("group", { name: "Recommendation direction" }).getByRole("button", { name: /Confidence/ })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: /Clear programme type/ }).click();
  await expect(page.getByLabel("Constellation programme type")).toBeFocused();
});
test("empty state is honest and clear-all recovers both views", async ({ page }) => {
  await page.goto("/constellation?q=not-a-real-programme&filter=ideas&type=institutional&view=directory");
  await expect(page.locator(".constellation-status")).toContainText("0 matching references");
  await expect(page.locator(".constellation-empty")).toBeVisible();
  await page.getByRole("button", { name: "Clear all filters", exact: true }).click();
  await expect(page.locator(".constellation-directory li")).toHaveCount(5);
  await page.getByRole("button", { name: "Immersive", exact: true }).click();
  await expect(page.locator(".constellation-node:visible")).toHaveCount(5);
});
test("selected path remains separate outside filters and view changes retain the full state", async ({ page }) => {
  await page.goto("/constellation?goal=ideas&audience=institutions&filter=connections&initiative=launchpad&view=immersive");
  await expect(page.locator(".constellation-status")).toContainText("1 matching reference");
  await expect(page.locator(".pinned-selection-note")).toContainText("kept separately");
  await expect(page.locator("#map-node-launchpad")).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Directory", exact: true }).click();
  await expect(page.locator("#directory-node-launchpad")).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByLabel("Constellation audience filter")).toHaveValue("institutions");
  await expect(page.getByLabel("Constellation goal filter")).toHaveValue("connections");
  await page.getByRole("button", { name: "Clear selected path", exact: true }).click();
  await expect(page.getByRole("searchbox")).toBeFocused();
  await expect(page.locator(".constellation-directory li")).toHaveCount(1);
});
test("related initiative navigation has stable heading focus and browser history", async ({ page }) => {
  await page.goto("/constellation?initiative=launchpad&view=directory");
  const related = page.locator(".constellation-related").getByRole("button", { name: /Mind Nutrients/ });
  await related.focus(); await page.keyboard.press("Enter");
  await expect(page.locator("#detail-title")).toHaveText("Mind Nutrients");
  await expect(page.locator("#detail-title")).toBeFocused();
  await page.goBack();
  await expect(page.locator("#detail-title")).toHaveText("Startup Launchpad");
  await page.goForward();
  await expect(page.locator("#detail-title")).toHaveText("Mind Nutrients");
});
test("invalid, duplicated and partial URL state is safe and does not inherit stored filters", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("interactup.preferences.v1", JSON.stringify({ goal: "ideas", audience: "founders", filter: "ideas", initiative: "launchpad" })));
  await page.goto("/constellation?q=MVP");
  await expect(page.getByLabel("Constellation audience filter")).toHaveValue("all");
  await expect(page.getByLabel("Constellation goal filter")).toHaveValue("all");
  await page.goto("/constellation?goal=bad&audience=admin&filter=wrong&initiative=evil&type=secret&view=broken");
  await expect(page.locator(".constellation-status")).toContainText("5 matching references");
  await expect(page.locator("#detail-title")).toContainText("One interest.");
  await page.goto("/constellation?filter=ideas&filter=connections&q=%3Cscript%3E");
  await expect(page.getByLabel("Constellation goal filter")).toHaveValue("all");
  await expect(page.getByRole("searchbox")).toHaveValue("<script>");
  await expect(page.locator(".constellation-empty")).toBeVisible();
});
test("all six audiences and three directions have honest results or organization pathways", async ({ page }) => {
  for (const goal of ["confidence","connections","ideas"]) for (const audience of ["students","professionals","institutions","companies","participants","founders"]) {
    await page.goto(`/constellation?goal=${goal}&audience=${audience}&view=directory`);
    if (audience === "companies") {
      await expect(page.locator(".organization-alternative")).toBeVisible();
      await expect(page.locator(".organization-alternative")).toContainText("No company-specific programme is verified");
      await expect(page.getByRole("link", { name: /Official partnership-query contact/ })).toHaveAttribute("href", "https://wa.me/918383848516");
    } else await expect(page.locator(".constellation-directory li").first()).toBeVisible();
  }
});
test("all seven widths fit, and immersive labels do not overlap or leave the visualization", async ({ page }) => {
  for (const width of [320,375,390,768,1024,1440,1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/constellation?view=immersive");
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const bounds = await page.locator(".landscape-stage").boundingBox();
    const nodes = await page.locator(".constellation-node").evaluateAll(elements => elements.map(element => { const r=element.getBoundingClientRect(); return { x:r.x,y:r.y,width:r.width,height:r.height }; }));
    for (const [i,a] of nodes.entries()) {
      expect(a.x, `left clearance ${width}`).toBeGreaterThanOrEqual(bounds!.x-1);
      expect(a.x+a.width, `right clearance ${width}`).toBeLessThanOrEqual(bounds!.x+bounds!.width+1);
      for (const b of nodes.slice(i+1)) expect(a.x < b.x+b.width && a.x+a.width > b.x && a.y < b.y+b.height && a.y+a.height > b.y, `overlap at ${width}`).toBe(false);
    }
  }
});
test("reduced motion and unavailable WebGL retain every discovery task without a canvas", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null; });
  await page.goto("/constellation?view=immersive");
  await expect(page.locator("canvas")).toHaveCount(0);
  await select(page,"launchpad");
  await expect(page.locator("#detail-title")).toHaveText("Startup Launchpad");
  await expect(page.locator(".loom-enter")).toHaveCSS("transform", "none");
  await page.getByRole("button", { name: "Directory", exact: true }).click();
  await expect(page.locator("#directory-node-launchpad")).toHaveAttribute("aria-pressed", "true");
});
test("route transitions dispose the hero and preserve the existing practice integration", async ({ page }, info) => {
  await page.setViewportSize({ width:1440,height:900 });
  await page.goto("/?goal=ideas&audience=founders&filter=all&initiative=launchpad");
  if (!info.project.name.includes("mobile")) await expect(page.locator(".weave-stage")).toHaveAttribute("data-scene-state", "interactive", { timeout:15000 });
  await page.getByRole("link", { name:"Open in Constellation", exact:true }).click();
  await expect(page.locator(".constellation-shell")).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
  await page.locator(".detail-action").getByRole("link").click();
  await expect(page).toHaveURL(/\/\?.*initiative=launchpad.*#practice/);
  await expect(page.getByLabel("Choose a prompt")).toHaveValue("what-if");
  await expect(page.locator(".local-milestone")).not.toHaveClass(/is-complete/);
  await expect(page.getByRole("radio", { name:"Bring ideas to life", exact:true })).toBeChecked();
});
test("global navigation works from the dedicated route including mobile Home", async ({ page }) => {
  await page.setViewportSize({ width:390,height:844 });
  await page.goto("/constellation?goal=ideas&audience=founders&view=directory");
  await page.getByRole("button", { name:"Open navigation" }).click();
  await page.getByRole("dialog").getByRole("button", { name:"About", exact:true }).click();
  await expect(page.locator("#about")).toBeFocused();
  await page.getByRole("button", { name:"Open navigation" }).click();
  await page.getByRole("dialog").getByRole("button", { name:"Explore", exact:true }).click();
  await expect(page.locator(".constellation-shell")).toBeVisible();
  await page.getByRole("button", { name:"Open navigation" }).click();
  await page.getByRole("dialog").getByRole("link", { name:"Home", exact:false }).click();
  await expect(page.locator(".hero")).toBeVisible();
  await expect(page.getByRole("dialog")).not.toBeVisible();
});
test("discovery visit emits no browser errors or external service requests", async ({ page }) => {
  const errors: string[] = [], external: string[] = [];
  page.on("pageerror",error => errors.push(error.message));
  page.on("console",message => { if (message.type() === "error") errors.push(message.text()); });
  page.on("request",request => { if (!request.url().startsWith("http://127.0.0.1:") && !request.url().startsWith("data:")) external.push(request.url()); });
  await page.goto("/constellation?view=immersive");
  await select(page,"fluency"); await select(page,"nutrients");
  await page.getByRole("searchbox").fill("business");
  await page.getByRole("button", { name:"Directory", exact:true }).click();
  await page.waitForTimeout(400);
  expect(errors).toEqual([]); expect(external).toEqual([]);
});

test("directory sources remain readable without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled:false, viewport:{ width:1440,height:900 } });
  try {
    const page = await context.newPage();
    await page.goto(`${baseURL}/constellation`);
    await expect(page.locator(".directory-view")).toBeVisible();
    await expect(page.locator(".constellation-directory li")).toHaveCount(5);
    await expect(page.locator(".constellation-directory").getByRole("link", { name:/Official source/ })).toHaveCount(5);
  } finally { await context.close(); }
});

test("blocked browser storage retains shareable selection and filters", async ({ page }) => {
  await page.addInitScript(() => { Storage.prototype.setItem = () => { throw new DOMException("Storage blocked", "SecurityError"); }; });
  await page.goto("/constellation?view=directory");
  await page.getByLabel("Constellation goal filter").selectOption("ideas");
  await select(page,"launchpad");
  await page.reload();
  await expect(page.getByLabel("Constellation goal filter")).toHaveValue("ideas");
  await expect(page.locator("#detail-title")).toHaveText("Startup Launchpad");
});

test("a visit without shared URL state resumes validated local discovery choices", async ({ page }) => {
  await page.goto("/constellation?goal=ideas&view=directory");
  await page.getByRole("searchbox").fill("MVP");
  await page.getByLabel("Constellation programme type").selectOption("enterprise");
  await select(page,"launchpad");
  await page.goto("/constellation");
  await expect(page.getByRole("searchbox")).toHaveValue("MVP");
  await expect(page.getByLabel("Constellation programme type")).toHaveValue("enterprise");
  await expect(page.locator("#detail-title")).toHaveText("Startup Launchpad");
});
