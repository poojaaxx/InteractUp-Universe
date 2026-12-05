import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = ["/", "/constellation", "/for/students", "/for/professionals", "/for/institutions", "/for/companies", "/for/communities", "/for/founders", "/passport", "/navigator", "/sign-in", "/sign-up", "/forgot-password", "/reset-password", "/account", "/participate?kind=participation&initiative=fluency", "/participate?kind=institution", "/participate?kind=company", "/privacy"];
for (const route of routes) {
  test(`visible ${route} has no automated WCAG A/AA violations`, async ({ page }) => {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    expect(results.violations.map(item => ({ id: item.id, targets: item.nodes.map(node => node.target) }))).toEqual([]);
  });
}
test("account options work by keyboard, dismiss predictably and retain guest access", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Account options", exact: true });
  await trigger.focus(); await page.keyboard.press("Enter");
  const nav = page.getByRole("navigation", { name: "Account options", exact: true });
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab"); await expect(nav.getByRole("link", { name: "Sign in", exact: true })).toBeFocused();
  await page.keyboard.press("Escape"); await expect(trigger).toBeFocused(); await expect(nav).not.toBeVisible();
  await trigger.click(); await page.mouse.click(8, 180); await expect(nav).not.toBeVisible();
  await trigger.click(); await expect(nav.getByRole("link", { name: "Create account", exact: true })).toHaveAttribute("href", "/sign-up?next=/account");
  expect((await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze()).violations).toEqual([]);
  await nav.getByRole("link", { name: "Continue exploring as a guest", exact: true }).click(); await expect(page).toHaveURL(/\/constellation/);
});
test("visible global account access fits all required widths and intermediate header breaks", async ({ page }) => {
  for (const width of [320, 375, 390, 768, 1024, 1100, 1200, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 }); await page.goto("/navigator");
    const trigger = page.getByRole("button", { name: "Account options", exact: true }); await expect(trigger).toBeVisible();
    const target = await trigger.boundingBox(); expect(target!.width).toBeGreaterThanOrEqual(44); expect(target!.height).toBeGreaterThanOrEqual(44);
    await trigger.click(); const panel = await page.locator(".account-navigation-panel").boundingBox();
    expect(panel!.x).toBeGreaterThanOrEqual(0); expect(panel!.x + panel!.width).toBeLessThanOrEqual(width);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});
test("prototype metadata, assets, robots and unknown-page recovery are valid", async ({ page, request, baseURL }) => {
  await page.goto("/passport"); await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${baseURL}/passport`);
  expect(await page.locator('meta[name="robots"]').getAttribute("content")).toContain("noindex");
  expect((await request.get("/robots.txt")).status()).toBe(200); expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
  const icon = await request.get("/icon.svg"); expect(icon.status()).toBe(200); expect(icon.headers()["content-type"]).toContain("image/svg");
  const social = await request.get("/opengraph-image"); expect(social.status()).toBe(200); expect(social.headers()["content-type"]).toContain("image/png");
  const missing = await page.goto("/not-a-real-path"); expect(missing?.status()).toBe(404); await expect(page.getByRole("heading", { level: 1 })).toHaveText("404 — This path isn’t here.");
  await page.getByRole("link", { name: "Explore the Constellation", exact: true }).click(); await expect(page).toHaveURL(/\/constellation/);
  for (const path of ["/auth/callback?code=public-invalid", "/auth/recovery?code=public-invalid"]) {
    const callback = await request.get(path, { maxRedirects: 0 });
    expect(callback.headers()["referrer-policy"]).toBe("no-referrer");
    expect(callback.headers()["cache-control"]).toContain("no-store");
    expect(callback.headers()["location"]).not.toContain("public-invalid");
  }
  const response = await request.get("/"); expect(response.headers()["content-security-policy"]).toContain("frame-ancestors 'none'"); expect(response.headers()["x-content-type-options"]).toBe("nosniff");
});
test("current handoffs describe delivered features and connect discovery to a saved plan", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 }); await page.goto("/");
  await page.getByRole("link", { name: "Find my path", exact: true }).click(); await expect(page).toHaveURL(/\/navigator/);
  await page.goto("/#passport"); await expect(page.locator(".passport-disclosure")).not.toContainText("planned for a later phase");
  await expect(page.locator(".passport-disclosure")).toContainText("signed-in account");
  await page.getByRole("button", { name: "Return with curiosity", exact: false }).click(); await expect(page.locator(".passport-step-detail")).toContainText("review saved paths");
});
