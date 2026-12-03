import { expect, test } from "@playwright/test";

test("hero is readable, local-only and keyboard reachable", async ({ page }) => {
  const errors: string[] = [];
  const externalRequests: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("request", (request) => { if (!request.url().startsWith("http://127.0.0.1:") && !request.url().startsWith("data:")) externalRequests.push(request.url()); });
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle("InteractUp Universe — Your potential. Beyond limits.");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Your potential.Beyond limits.");
  await expect(page.getByRole("button", { name: "Explore opportunities" })).toBeVisible();
  expect(await page.locator('.skip-link').evaluate(element=>element.getBoundingClientRect().bottom)).toBeLessThanOrEqual(0);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  expect(await page.locator('.skip-link').evaluate(element=>element.getBoundingClientRect().top)).toBeGreaterThanOrEqual(0);
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  expect(await page.locator('.skip-link').evaluate(element=>element.getBoundingClientRect().bottom)).toBeLessThanOrEqual(0);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(700);
  expect(errors).toEqual([]);
  expect(externalRequests).toEqual([]);
});

test("all goals change context and survive refresh with a shareable URL", async ({ page }) => {
  await page.goto("/");
  for (const [id, title, context] of [
    ["confidence", "Build confidence", "A little courage opens a whole new direction."],
    ["connections", "Find connections", "Your next connection could change your perspective."],
    ["ideas", "Bring ideas to life", "Give that what-if a place to begin."],
  ]) {
    await page.getByText(title, { exact: true }).click();
    await expect(page.getByRole("radio", { name: title, exact: true })).toBeChecked();
    await expect(page.locator(".hero-context")).toHaveText(context);
    await expect(page).toHaveURL(new RegExp(`goal=${id}`));
    await expect(page.locator(".weave-stage")).toHaveAttribute("data-selected-goal", id);
  }
  await page.reload();
  await expect(page.getByRole("radio", { name: "Bring ideas to life", exact: true })).toBeChecked();
  await page.getByRole("radio", { name: "Build confidence", exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "Find connections", exact: true })).toBeChecked();
});

test("future destinations are honest dialogs and return focus", async ({ page }) => {
  await page.goto("/?goal=ideas");
  const action = page.getByRole("button", { name: "Explore opportunities" });
  await action.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("Community discovery is taking shape");
  await expect(dialog).toContainText("Bring ideas to life");
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(action).toBeFocused();
  await expect(page).toHaveURL(/\/?goal=ideas/);
});

test("mobile navigation traps focus, closes and hands off to a future destination", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open navigation" });
  await trigger.click();
  const menu = page.getByRole("dialog", { name: "YOUR UNIVERSE, AT A GLANCE" });
  await expect(menu.getByRole("button", { name: "Close dialog" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  expect(await menu.evaluate((dialog) => dialog.contains(document.activeElement))).toBe(true);
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await trigger.click();
  await menu.getByRole("button", { name: "Colleges & institutions" }).click();
  await expect(page.getByRole("dialog", { name: "New perspectives for your students." })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
});

test("desktop audience disclosure supports Escape and focus restoration", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const summary = page.locator(".audience-disclosure summary");
  await summary.click();
  await expect(page.getByRole("button", { name: "Young professionals", exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(summary).toBeFocused();
  await summary.click();
  await page.getByRole("button", { name: "Companies & brands", exact: true }).click();
  await expect(page.getByRole("dialog")).toContainText("does not list or imply existing brand partnerships");
  await page.keyboard.press("Escape");
  await expect(summary).toBeFocused();
});

test("reduced motion retains static artwork and all goal controls", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".weave-stage")).toHaveAttribute("data-scene-state", "static");
  await expect(page.locator("canvas")).toHaveCount(0);
  await page.getByText("Bring ideas to life", { exact: true }).click();
  await expect(page.getByRole("radio", { name: "Bring ideas to life", exact: true })).toBeChecked();
  expect(await page.locator(".weave-poster path").first().evaluate((element) => getComputedStyle(element).transitionDuration)).toBe("0s");
});

for (const failure of ["unavailable", "initialization exception"] as const) {
test(`WebGL ${failure} preserves artwork, context and navigation`, async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript((throwsOnContext) => {
    HTMLCanvasElement.prototype.getContext = new Proxy(HTMLCanvasElement.prototype.getContext, {
      apply(target, receiver, args) {
        if (String(args[0]).startsWith("webgl")) {
          if (throwsOnContext) throw new Error("Simulated unavailable graphics driver");
          return null;
        }
        return Reflect.apply(target, receiver, args);
      },
    });
  }, failure === "initialization exception");
  await page.goto("/");
  await page.waitForTimeout(700);
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(page.locator(".weave-stage")).toHaveAttribute("data-scene-state", "static");
  await page.getByText("Find connections", { exact: true }).click();
  await expect(page.locator(".hero-context")).toContainText("change your perspective");
  await page.getByRole("button", { name: "Explore opportunities" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  expect(errors).toEqual([]);
});
}

test("all required viewport widths fit without horizontal overflow", async ({ page }) => {
  for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `overflow at ${width}px`).toBe(true);
    await expect(page.getByRole("button", { name: "Explore opportunities" })).toBeVisible();
  }
});

test("compact mobile controls retain descriptions and handle rapid selections", async ({ page }) => {
  for(const width of [320,390]){
    await page.setViewportSize({width,height:844});
    await page.goto('/');
    await page.evaluate(()=>document.fonts.ready);
    expect(await page.locator('.goal-options').evaluate(element=>element.getBoundingClientRect().bottom)).toBeLessThan(800);
    for(const title of ['Find connections','Bring ideas to life','Build confidence','Bring ideas to life']) await page.getByText(title,{exact:true}).click();
    await expect(page).toHaveURL(/goal=ideas/);
    await expect(page.locator('.goal-detail')).toHaveText('Follow your curiosity. Start something.');
    await expect(page.getByRole('radio',{name:'Bring ideas to life',exact:true})).toHaveAccessibleDescription('Follow your curiosity. Start something.');
    await expect(page.locator('canvas')).toHaveCount(0);
  }
});

test("desktop scene responds, settles, and can switch to a static view", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "WebGL is intentionally not loaded on mobile/reduced-motion devices.");
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const stage = page.locator(".weave-stage");
  await expect(stage).toHaveAttribute("data-scene-state", "interactive", { timeout: 30_000 });
  const canvas = page.locator("canvas");
  await page.mouse.move(20, 20);
  await page.waitForTimeout(1200);
  const frames = Number(await canvas.getAttribute("data-frames"));
  await page.waitForTimeout(400);
  expect(Number(await canvas.getAttribute("data-frames"))).toBe(frames);
  expect(Number(await canvas.getAttribute("data-triangles"))).toBeGreaterThan(0);
  expect(Number(await canvas.getAttribute("data-triangles"))).toBeLessThanOrEqual(30_000);
  const originalPerspective=await canvas.getAttribute('data-orientation');
  const transitionSamples = await page.evaluate(async () => {
    (document.querySelector('input[value="connections"]') as HTMLInputElement).click();
    const samples:string[]=[];
    for(let frame=0;frame<12;frame++){
      await new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));
      samples.push(document.querySelector('canvas')?.getAttribute('data-orientation')||'');
    }
    return [...new Set(samples)];
  });
  expect(transitionSamples.length).toBeGreaterThan(2);
  await expect.poll(async () => Number(await canvas.getAttribute("data-frames"))).toBeGreaterThan(frames);
  await expect.poll(async()=>await canvas.getAttribute('data-orientation')).not.toBe(originalPerspective);
  for(const title of ['Bring ideas to life','Build confidence','Find connections','Bring ideas to life']) await page.getByText(title,{exact:true}).click();
  await expect(page).toHaveURL(/goal=ideas/);
  await expect.poll(async()=>await canvas.getAttribute('data-orientation')).toBe('-0.2300,-0.4800,0.1000');
  await page.getByRole("button", { name: "Use static artwork", exact: true }).click();
  await expect(canvas).toHaveCount(0);
  await expect(stage).toHaveAttribute("data-scene-state", "static");
  await page.getByRole("button", { name: "Use interactive artwork", exact: true }).click();
  await expect(stage).toHaveAttribute("data-scene-state", "interactive");
  await page.locator("canvas").evaluate((element) => {
    if (element instanceof HTMLCanvasElement) element.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext();
  });
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(page.getByText("Static artwork · interactive view unavailable")).toBeVisible();
  expect(errors).toEqual([]);
});
