import { expect, test } from "@playwright/test";

test("selected Startup handoff stays first, open, contextual and shareable without replacing explicit choices", async ({ page }) => {
  await page.goto("/?goal=connections&audience=institutions&filter=connections");
  await page.locator("#node-launchpad").click();
  await page.locator("#ecosystem-detail").getByRole("button", { name: "Explore these paths" }).click();
  await expect(page.locator("#opportunities")).toBeFocused();
  await expect(page.locator(".opportunity-row").first()).toHaveAttribute("data-initiative", "launchpad");
  await expect(page.locator(".opportunity-row").first().locator("details")).toHaveAttribute("open", "");
  await expect(page.locator(".selection-context")).toContainText("outside your current filters");
  await expect(page.getByRole("radio", { name: "Find connections", exact: true })).toBeChecked();
  await expect(page.getByRole("combobox", { name: "Filter opportunities by audience" })).toHaveValue("institutions");
  await expect(page.locator(".goal-filters").getByRole("button", { name: "Connection", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await expect(page.locator(".opportunity-row").first()).toHaveAttribute("data-initiative", "launchpad");
  await expect(page.locator("#node-launchpad")).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Browse all opportunities", exact: true }).click();
  await expect(page.locator(".opportunity-row")).toHaveCount(5);
  await expect(page.locator(".selection-context")).toHaveCount(0);
});

test("related ecosystem keyboard activation retains logical focus on the selected node", async ({ page }) => {
  await page.goto("/");
  const related = page.locator(".related-paths").getByRole("button", { name: /Startup Launchpad/ });
  await related.focus(); await page.keyboard.press("Enter");
  await expect(page.locator("#node-launchpad")).toBeFocused();
  await expect(page.locator("#node-launchpad")).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#ecosystem-detail [role=status]")).toContainText("Startup Launchpad");
});

test("explicit filter persists through reload, conflicting goal, browser history and local resume", async ({ page }) => {
  await page.goto("/");
  await page.locator(".goal-filters").getByRole("button", { name: "Ideas", exact: true }).click();
  await expect(page.locator(".opportunity-row")).toHaveCount(3);
  await page.reload();
  await expect(page.locator(".goal-filters").getByRole("button", { name: "Ideas", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.locator("label.goal-option").filter({ has: page.getByRole("radio", { name: "Build confidence", exact: true }) }).click();
  await expect(page.locator(".opportunity-row")).toHaveCount(3);
  await expect(page.getByRole("radio", { name: "Build confidence", exact: true })).toBeChecked();
  await page.goBack();
  await expect(page.getByRole("radio", { name: "Bring ideas to life", exact: true })).toBeChecked();
  await page.goForward();
  await expect(page.getByRole("radio", { name: "Build confidence", exact: true })).toBeChecked();
  await page.goto("/");
  await expect(page.locator(".goal-filters").getByRole("button", { name: "Ideas", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".opportunity-row")).toHaveCount(3);
});

test("shared URL fields beat stored state and invalid or missing shared fields use defaults", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("interactup.preferences.v1", JSON.stringify({ goal: "ideas", audience: "founders", filter: "ideas", initiative: "launchpad" })));
  await page.goto("/?goal=connections");
  await expect(page.locator(".audience-panel")).toHaveAttribute("data-audience", "all");
  await expect(page.locator(".goal-filters").getByRole("button", { name: "All paths", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".selection-context")).toHaveCount(0);
  await page.goto("/?goal=wrong&audience=admin&filter=unknown&initiative=evil");
  await expect(page.getByRole("radio", { name: "Build confidence", exact: true })).toBeChecked();
  await expect(page.locator(".opportunity-row")).toHaveCount(5);
  await page.goto("/?goal=confidence&audience=founders&filter=ideas&initiative=launchpad");
  await expect(page.getByRole("radio", { name: "Build confidence", exact: true })).toBeChecked();
  await expect(page.locator(".opportunity-row").first()).toHaveAttribute("data-initiative", "launchpad");
  await expect(page.locator(".goal-filters").getByRole("button", { name: "Ideas", exact: true })).toHaveAttribute("aria-pressed", "true");
});

test("every goal and audience combination has a meaningful available primary and closing action", async ({ page }) => {
  for (const goal of ["confidence", "connections", "ideas"]) {
    for (const audience of ["students", "professionals", "institutions", "companies", "participants", "founders"]) {
      await page.goto(`/?goal=${goal}&audience=${audience}`);
      const target = audience === "companies" || audience === "institutions" ? audience : "opportunities";
      await page.locator(".hero-actions").getByRole("button", { name: "Explore opportunities", exact: true }).click();
      await expect(page.locator(`#${target}`)).toBeFocused();
      if (audience === "companies") await expect(page.locator("#companies")).toContainText("no company-specific offer has been verified");
      await page.locator(".closing-bottom button").click();
      await expect(page.locator(`#${target}`)).toBeFocused();
    }
  }
});

test("tablet artwork and CTA content stay separated throughout the breakpoint range and all poses", async ({ page }) => {
  for (const width of [720, 767, 768, 800, 900, 1024, 1099]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    for (const name of ["Build confidence", "Find connections", "Bring ideas to life"]) {
      await page.locator("label.goal-option").filter({ has: page.getByRole("radio", { name, exact: true }) }).click();
      const art = await page.locator(".weave-composition").boundingBox();
      const actions = await page.locator(".hero-actions").boundingBox();
      expect(art).not.toBeNull(); expect(actions).not.toBeNull();
      const overlap = art!.x < actions!.x + actions!.width && art!.x + art!.width > actions!.x && art!.y < actions!.y + actions!.height && art!.y + art!.height > actions!.y;
      expect(overlap, `art/action clearance at ${width}, ${name}`).toBe(false);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
  }
});

test("mobile shortcut leads to contextual practice and actual local context persists in Passport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto("/?goal=ideas&audience=founders&initiative=launchpad");
  await page.locator(".hero-quick-action").click();
  await expect(page.locator("#practice")).toBeFocused();
  await expect(page.getByLabel("Choose a prompt")).toHaveValue("what-if");
  await page.getByRole("button", { name: "Start 30 seconds", exact: true }).click();
  await page.clock.fastForward(30000);
  await page.getByRole("button", { name: "See the local demo milestone", exact: true }).click();
  await expect(page.locator("#passport")).toBeFocused();
  await expect(page.locator(".milestone-context")).toContainText("Following Startup Launchpad");
  await page.reload();
  await expect(page.locator(".milestone-context")).toContainText("Ideas");
  await expect(page.locator(".local-milestone")).toHaveClass(/is-complete/);
  await page.locator(".closing-bottom button").click();
  await expect(page.locator("#passport")).toBeFocused();
});
