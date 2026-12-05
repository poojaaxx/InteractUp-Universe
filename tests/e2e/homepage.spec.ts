import { expect, test } from "@playwright/test";

test("homepage sections, footer and every internal anchor have real destinations", async ({ page }) => {
  await page.goto("/");
  for (const id of ["audience", "ecosystem", "opportunities", "practice", "passport", "about", "institutions", "companies"]) await expect(page.locator(`#${id}`)).toHaveCount(1);
  await expect(page.getByRole("contentinfo")).toContainText("independent competition redesign by Poojaa");
  const broken = await page.locator('a[href^="#"]').evaluateAll(links => links.map(link => link.getAttribute("href")!).filter(href => !document.getElementById(href.slice(1))));
  expect(broken).toEqual([]);
  const mobileTrigger = page.getByRole("button", { name: "Open navigation" });
  if (await mobileTrigger.isVisible()) {
    await mobileTrigger.click();
    await page.getByRole("dialog").getByRole("button", { name: "About", exact: true }).click();
  } else await page.getByRole("link", { name: "About", exact: true }).click();
  await expect(page.locator("#about")).toBeFocused();
  await expect(page).toHaveURL(/#about$/);
  await page.getByRole("link", { name: "Back to top", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("all six audience choices personalize content and persist with URL priority", async ({ page }) => {
  await page.goto("/?goal=ideas");
  const group = page.getByRole("group", { name: "Choose your audience" });
  for (const [id, label, context] of [
    ["students", "Students", "Find your voice. Find your people."],
    ["professionals", "Young professionals", "Bring a new perspective to work."],
    ["institutions", "Colleges & institutions", "Take learning beyond the lecture."],
    ["companies", "Companies & brands", "Start with a shared possibility."],
    ["participants", "Community participants", "A conversation is a place to start."],
    ["founders", "Aspiring entrepreneurs", "Give your what-if some company."],
  ]) {
    await group.getByRole("button", { name: new RegExp(label) }).click();
    await expect(page.locator(".audience-panel")).toContainText(context);
    await expect(page).toHaveURL(new RegExp(`goal=ideas&audience=${id}`));
  }
  await page.reload();
  await expect(page.locator(".audience-panel")).toHaveAttribute("data-audience", "founders");
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("interactup.preferences.v1")!))).toEqual({ goal: "ideas", audience: "founders", filter: "all", initiative: null });
  await page.goto("/");
  await expect(page.locator(".audience-panel")).toHaveAttribute("data-audience", "founders");
  await expect(page.getByRole("radio", { name: "Bring ideas to life", exact: true })).toBeChecked();
  await page.goto("/?goal=connections&audience=institutions");
  await expect(page.locator(".audience-panel")).toHaveAttribute("data-audience", "institutions");
  await expect(page.getByRole("radio", { name: "Find connections", exact: true })).toBeChecked();
  await page.getByRole("button", { name: "Clear preferences", exact: true }).click();
  await expect(page.locator(".audience-panel")).toHaveAttribute("data-audience", "all");
  await expect(page).not.toHaveURL(/audience=/);
});

test("invalid URL/storage values are ignored and blocked storage does not break selection", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("interactup.preferences.v1", '{"goal":"invalid","audience":"unknown"}');
    Storage.prototype.setItem = () => { throw new DOMException("Storage blocked", "SecurityError"); };
  });
  await page.goto("/?goal=unknown&audience=admin");
  await expect(page.getByRole("radio", { name: "Build confidence", exact: true })).toBeChecked();
  await expect(page.locator(".audience-panel")).toHaveAttribute("data-audience", "all");
  await page.getByRole("group", { name: "Choose your audience" }).getByRole("button", { name: /Students/ }).click();
  await expect(page.locator(".audience-panel")).toHaveAttribute("data-audience", "students");
  await expect(page.locator(".preference-note")).toContainText("Storage is unavailable");
});

test("keyboard ecosystem selection gives related context without another WebGL canvas", async ({ page }) => {
  await page.goto("/?goal=ideas");
  const group = page.getByRole("group", { name: "Explore initiative connections" });
  const node = group.getByRole("button", { name: /Mind Nutrients/ });
  await node.focus(); await page.keyboard.press("Space");
  await expect(node).toHaveAttribute("aria-pressed", "true");
  await expect(node).toBeFocused();
  await expect(page.locator("#ecosystem-detail")).toContainText("Peer-led learning");
  await expect(page.locator(".related-paths")).toContainText("Startup Launchpad");
  await expect(page.locator(".network-legend")).toContainText("do not represent people, partnerships or membership");
  expect(await page.locator("canvas").count()).toBeLessThanOrEqual(1);
  await page.locator("#ecosystem-detail").getByRole("button", { name: "Explore these paths" }).click();
  await expect(page.locator("#opportunities")).toBeFocused();
});

test("discovery filters, details, empty/reset state and honest schedules work", async ({ page }) => {
  await page.goto("/");
  const filters = page.getByRole("group", { name: "Filter opportunities by goal" });
  await filters.getByRole("button", { name: "Ideas", exact: true }).click();
  await expect(page.locator(".opportunity-row")).toHaveCount(3);
  await expect(page.locator(".opportunity-list")).not.toContainText("Fluency chapters");
  await expect(page.getByRole("radio", { name: "Bring ideas to life", exact: true })).toBeChecked();
  await page.locator("summary").filter({ hasText: "Explore Startup Launchpad" }).click();
  const detail = page.locator(".opportunity-row").filter({ hasText: "Startup Launchpad" });
  await expect(detail.locator("details")).toHaveAttribute("open", "");
  await expect(detail).toContainText("does not offer funding, matching or application delivery");
  await expect(detail.getByRole("link", { name: /Official information/ })).toHaveAttribute("href", "https://www.interactup.in/#startup");
  await page.getByRole("combobox", { name: "Filter opportunities by audience" }).selectOption("companies");
  await expect(page.locator(".opportunity-row")).toHaveCount(0);
  await expect(page.locator(".discovery-empty")).toBeVisible();
  await page.getByRole("button", { name: "Reset discovery", exact: true }).click();
  await expect(page.locator(".opportunity-row")).toHaveCount(5);
  await expect(page.locator(".schedule-note")).toContainText("not verified a current event schedule");
});

test("practice counts down, pauses, resets, completes once and persists a labeled local milestone", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto("/");
  await page.locator("#practice").scrollIntoViewIfNeeded();
  const start = page.getByRole("button", { name: "Start 30 seconds", exact: true });
  await start.click();
  await page.clock.fastForward(5000);
  await expect(page.getByRole("timer")).toHaveText("00:25");
  await page.getByRole("button", { name: "Pause practice", exact: true }).click();
  await page.clock.fastForward(6000);
  await expect(page.getByRole("timer")).toHaveText("00:25");
  await expect(page.locator(".local-milestone")).toContainText("No completed timer");
  await page.getByRole("button", { name: "Reset timer", exact: true }).click();
  await expect(page.getByRole("timer")).toHaveText("00:30");
  await page.getByLabel("Choose a prompt").selectOption("what-if");
  await expect(page.locator(".practice-prompt")).toContainText("everyday problem");
  await start.click(); await page.clock.fastForward(30000);
  await expect(page.locator(".practice-controls")).toHaveAttribute("data-timer-state", "complete");
  await expect(page.locator(".practice-status")).toContainText("Practice timer finished");
  await expect(page.locator(".local-milestone")).toContainText("30-second timer finished");
  await expect(page.locator(".local-milestone")).toContainText("not a measured skill or official certificate");
  await page.reload();
  await expect(page.locator(".local-milestone")).toHaveClass(/is-complete/);
  await page.getByRole("button", { name: "Clear demo milestone", exact: true }).click();
  await expect(page.locator(".local-milestone")).not.toHaveClass(/is-complete/);
  expect(await page.evaluate(() => localStorage.getItem("interactup.practice-demo.v1"))).toBeNull();
});

test("Passport steps are illustrative and do not earn activity by clicking", async ({ page }) => {
  await page.goto("/");
  const group = page.getByRole("group", { name: "Preview Passport steps" });
  await group.getByRole("button", { name: /Return with curiosity/ }).click();
  await expect(page.locator(".passport-step-detail")).toContainText("Continue your journey");
  await expect(page.locator(".passport-disclosure")).toContainText("No account, official credits, certificate");
  await expect(page.locator(".local-milestone")).toContainText("No completed timer");
});

test("complete page stays usable with reduced motion and emits no errors or external requests", async ({ page }) => {
  const errors: string[] = [], external: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  page.on("request", request => { if (!request.url().startsWith("http://127.0.0.1:") && !request.url().startsWith("data:")) external.push(request.url()); });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const id of ["audience", "ecosystem", "opportunities", "practice", "passport", "about", "collaborate"]) { await page.locator(`#${id}`).scrollIntoViewIfNeeded(); await page.waitForTimeout(80); }
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Start 30 seconds", exact: true })).toBeAttached();
  expect(await page.locator(".story-thread").first().evaluate(element => getComputedStyle(element).strokeDashoffset)).toBe("0px");
  expect(errors).toEqual([]); expect(external).toEqual([]);
});

test("coordinated scroll narrative initializes and cleans up on reduced-motion change", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.locator("#audience").scrollIntoViewIfNeeded();
  await expect(page.locator("#homepage-story")).toHaveAttribute("data-scroll-motion", "active");
  await page.locator("#practice").scrollIntoViewIfNeeded();
  await expect(page.getByRole("button", { name: "Start 30 seconds", exact: true })).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("#homepage-story")).toHaveAttribute("data-scroll-motion", "static");
  expect(await page.locator(".story-thread").first().evaluate(element => getComputedStyle(element).strokeDashoffset)).toBe("0px");
  await expect(page.locator("canvas")).toHaveCount(0);
});
