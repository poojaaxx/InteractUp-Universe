import { test, expect } from "@playwright/test";

test("public canonical metadata points to its own implemented route", async ({ page, request, baseURL }) => {
  for (const route of ["/", "/constellation", "/navigator", "/passport", "/for/students", "/for/professionals", "/for/institutions", "/for/companies", "/for/communities", "/for/founders"]) {
    await page.goto(route);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    const target = new URL(canonical!);
    expect(target.origin).toBe(new URL(baseURL!).origin);
    expect(target.pathname, route).toBe(route);
    expect(target.search).toBe("");
    expect((await request.get(target.href)).status(), route).toBe(200);
  }
});

test("account and recovery links fetch on navigation rather than speculative prefetch", async ({ page }) => {
  const prefetches: string[] = [], errors: string[] = [];
  page.on("request", request => {
    if (request.headers()["next-router-prefetch"]) prefetches.push(new URL(request.url()).pathname);
  });
  page.on("pageerror", error => errors.push(error.message));
  for (const route of ["/passport", "/account", "/sign-up", "/sign-in", "/forgot-password", "/reset-password", "/privacy", "/participate?kind=company", "/participate?kind=institution"]) {
    await page.goto(route);
    await expect(page.locator("main")).toBeVisible();
    await page.waitForTimeout(200);
  }
  expect(prefetches).toEqual([]);
  await page.getByRole("link", { name: "Sign in to submit a prototype request", exact: true }).click();
  await expect(page).toHaveURL(/\/sign-in\?next=/);
  await expect(page.locator(".account-primary")).toBeDisabled();
  await page.getByRole("link", { name: "Continue with local Passport", exact: true }).click();
  await expect(page).toHaveURL(/\/passport/);
  await expect(page.getByRole("complementary", { name: "Storage mode" })).toContainText("GUEST / LOCAL MODE");
  expect(errors).toEqual([]);
  expect(prefetches).toEqual([]);
});
